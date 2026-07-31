const roles = [
  "Farmer",
  "Buyer",
  "Consumer",
];

const RoleSelector = ({ selectedRole, setSelectedRole }) => {
  return (
    <div className="grid grid-cols-3 gap-3">

      {roles.map((role) => (
        <button
          key={role}
          type="button"
          onClick={() => setSelectedRole(role)}
          className={`p-3 rounded-xl border font-medium transition-all
          ${
            selectedRole === role
              ? "bg-green-600 text-white border-green-600"
              : "bg-white hover:border-green-500"
          }`}
        >
          {role}
        </button>
      ))}

    </div>
  );
};

export default RoleSelector;