function Card({ title, children }) {
  return (
    <div className="card" style={{ margin: 24, padding: 24, border: '1px solid #ccc', borderRadius: 8, maxWidth: 350, minHeight: 400, background: '#fff', boxShadow: '0 2px 8px #eee', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'flex-start' }}>
      <h3 style={{ textAlign: 'center', width: '100%' }}>{title}</h3>
      <hr style={{ width: '100%' }} />
      <div style={{ width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        {children}
      </div>
    </div>
  );
}

export default Card;
