const pool = require('../config/db');

/*
=========================================
Get All Warehouses
=========================================
*/
const getAllWarehouses = async () => {

  const result = await pool.query(
    `
    SELECT
      w.id,
      w.batch_number,
      w.storage_location,
      w.expiry_date,
      w.available_quantity,
      w.reserved_quantity,
      w.damaged_quantity,
      w.created_at,

      p.name AS product_name,

      u.name AS buyer_name

    FROM warehouse w

    LEFT JOIN products p
      ON w.product_id = p.id

    LEFT JOIN users u
      ON w.buyer_id = u.id

    ORDER BY w.id DESC
    `
  );

  return result.rows;
};

/*
=========================================
Get Inventory Batches
=========================================
*/
const getInventoryBatches = async () => {

  const result = await pool.query(
    `
    SELECT
      i.id,
      i.quantity,
      i.available_quantity,
      i.purchase_price,
      i.status,
      i.created_at,

      p.name AS product_name,

      u.name AS buyer_name

    FROM inventory i

    LEFT JOIN products p
      ON i.product_id = p.id

    LEFT JOIN users u
      ON i.buyer_id = u.id

    ORDER BY i.id DESC
    `
  );

  return result.rows;
};

/*
=========================================
Adjust Inventory Stock
=========================================
*/
const adjustInventoryStock = async (
  warehouseId,
  quantity,
  reason,
  adjustedBy
) => {

  const client = await pool.connect();

  try {

    await client.query('BEGIN');

    // Get warehouse row
    const current = await client.query(
      `
      SELECT *
      FROM warehouse
      WHERE id = $1
      FOR UPDATE
      `,
      [warehouseId]
    );

    if (current.rows.length === 0) {
      throw new Error('Warehouse stock not found');
    }

    const row = current.rows[0];

    const newQty =
      Number(row.available_quantity) + Number(quantity);

    if (newQty < 0) {
      throw new Error('Insufficient stock');
    }

    // Update warehouse stock
    await client.query(
      `
      UPDATE warehouse
      SET available_quantity = $1
      WHERE id = $2
      `,
      [newQty, warehouseId]
    );

    // Log adjustment
    await client.query(
      `
      INSERT INTO inventory_adjustments (
        warehouse_id,
        inventory_id,
        product_id,
        adjustment_type,
        quantity,
        reason,
        adjusted_by
      )
      VALUES ($1,$2,$3,$4,$5,$6,$7)
      `,
      [
        row.id,
        row.inventory_id,
        row.product_id,
        quantity >= 0 ? 'increase' : 'decrease',
        Math.abs(quantity),
        reason,
        adjustedBy,
      ]
    );

    await client.query('COMMIT');

    return {
      warehouse_id: row.id,
      available_quantity: newQty,
    };

  } catch (error) {

    await client.query('ROLLBACK');

    throw error;

  } finally {

    client.release();

  }
};

/*
=========================================
Mark Damaged Stock
=========================================
*/
const markDamagedStock = async (
  warehouseId,
  quantity,
  reason,
  adjustedBy
) => {

  const client = await pool.connect();

  try {

    await client.query('BEGIN');

    const current = await client.query(
      `
      SELECT *
      FROM warehouse
      WHERE id = $1
      FOR UPDATE
      `,
      [warehouseId]
    );

    if (current.rows.length === 0) {
      throw new Error('Warehouse stock not found');
    }

    const row = current.rows[0];

    if (Number(row.available_quantity) < Number(quantity)) {
      throw new Error('Not enough stock to mark damaged');
    }

    const newAvailable =
      Number(row.available_quantity) - Number(quantity);

    const newDamaged =
      Number(row.damaged_quantity) + Number(quantity);

    await client.query(
      `
      UPDATE warehouse
      SET
        available_quantity = $1,
        damaged_quantity = $2
      WHERE id = $3
      `,
      [newAvailable, newDamaged, warehouseId]
    );

    await client.query(
      `
      INSERT INTO inventory_adjustments (
        warehouse_id,
        inventory_id,
        product_id,
        adjustment_type,
        quantity,
        reason,
        adjusted_by
      )
      VALUES ($1,$2,$3,'damaged',$4,$5,$6)
      `,
      [
        row.id,
        row.inventory_id,
        row.product_id,
        quantity,
        reason,
        adjustedBy,
      ]
    );

    await client.query('COMMIT');

    return {
      warehouse_id: row.id,
      available_quantity: newAvailable,
      damaged_quantity: newDamaged,
    };

  } catch (error) {

    await client.query('ROLLBACK');

    throw error;

  } finally {

    client.release();

  }
};

/*
=========================================
Transfer Inventory Between Warehouses
=========================================
*/
const transferInventoryStock = async (
  fromWarehouseId,
  toWarehouseId,
  quantity,
  transferredBy
) => {

  const client = await pool.connect();

  try {

    await client.query('BEGIN');

    // Lock source row
    const source = await client.query(
      `
      SELECT *
      FROM warehouse
      WHERE id = $1
      FOR UPDATE
      `,
      [fromWarehouseId]
    );

    if (source.rows.length === 0) {
      throw new Error('Source warehouse not found');
    }

    // Lock destination row
    const target = await client.query(
      `
      SELECT *
      FROM warehouse
      WHERE id = $1
      FOR UPDATE
      `,
      [toWarehouseId]
    );

    if (target.rows.length === 0) {
      throw new Error('Destination warehouse not found');
    }

    const fromRow = source.rows[0];
    const toRow = target.rows[0];

    if (
      Number(fromRow.available_quantity) < Number(quantity)
    ) {
      throw new Error('Insufficient stock in source warehouse');
    }

    // Deduct source
    await client.query(
      `
      UPDATE warehouse
      SET available_quantity = available_quantity - $1
      WHERE id = $2
      `,
      [quantity, fromWarehouseId]
    );

    // Add destination
    await client.query(
      `
      UPDATE warehouse
      SET available_quantity = available_quantity + $1
      WHERE id = $2
      `,
      [quantity, toWarehouseId]
    );

    // Log transfer
    await client.query(
      `
      INSERT INTO inventory_transfers (
        from_warehouse_id,
        to_warehouse_id,
        inventory_id,
        product_id,
        quantity,
        transferred_by
      )
      VALUES ($1,$2,$3,$4,$5,$6)
      `,
      [
        fromWarehouseId,
        toWarehouseId,
        fromRow.inventory_id,
        fromRow.product_id,
        quantity,
        transferredBy,
      ]
    );

    await client.query('COMMIT');

    return {
      from_warehouse_id: fromWarehouseId,
      to_warehouse_id: toWarehouseId,
      transferred_quantity: quantity,
    };

  } catch (error) {

    await client.query('ROLLBACK');

    throw error;

  } finally {

    client.release();

  }
};

module.exports = {
  getAllWarehouses,
  getInventoryBatches,
  adjustInventoryStock,
  markDamagedStock,
  transferInventoryStock,
};