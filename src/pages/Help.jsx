function Help() {
  return (
    <div className="help-page">
      <h2>Help & Guide</h2>
      
      <section>
        <h3>Getting Started</h3>
        <p>Welcome to your Personal Event Planner! This guide will help you navigate the app.</p>
      </section>
      
      <section>
        <h3>How to Register</h3>
        <p>Click "Register" and fill in your name, email, username, and password. Make sure to use a valid email address.</p>
      </section>
      
      <section>
        <h3>How to Create Events</h3>
        <p>After logging in, click "Add Event" and fill in the event details including name, date, time, description, and location.</p>
      </section>
      
      <section>
        <h3>Managing Your Events</h3>
        <p>View all your events on the Dashboard. You can edit or delete events as needed.</p>
      </section>
      
      <section>
        <h3>Tips for Organization</h3>
        <ul>
          <li>Add events as soon as you schedule them</li>
          <li>Include detailed descriptions for important events</li>
          <li>Check your dashboard regularly</li>
        </ul>
      </section>
    </div>
  );
}

export default Help;