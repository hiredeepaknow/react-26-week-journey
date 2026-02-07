function Introduction() {
  return (
    <div className="introduction">
      <h2 style={{ color: "darkred" }}>About this journey</h2>
      <p>
        Starting my <strong>26-week</strong> React Mastery journey!
      </p>
      <p>Today Date is {new Date().toLocaleDateString()}</p>
    </div>
  );
}

export default Introduction;
