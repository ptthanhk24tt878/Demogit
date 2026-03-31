function MyComponent({ title, role, description }) {
  return (
    <div>
      <h3>{title}</h3>
      <p className="role">{role}</p>
      <p className="description">{description}</p>
    </div>
  );
}

export default MyComponent;
