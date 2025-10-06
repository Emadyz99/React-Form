// Form.jsx
import './Form.css'
import React, { Component } from 'react'

export default class Form extends Component {
  state = {
    email: '',
    password: '',
    passwordRepeat: '',
    error: null
  };

  handleChange = (e) => {
    const { name, value } = e.target;
    this.setState({ [name]: value });
  };

  handleSubmit = (e) => {
    e.preventDefault();
    const { password, passwordRepeat, email } = this.state;

    if (!email) {
      this.setState({ error: 'Email is required' });
      return;
    }
    if (password.length < 6) {
      this.setState({ error: 'Password must be at least 6 characters' });
      return;
    }
    if (password !== passwordRepeat) {
      this.setState({ error: 'Passwords do not match' });
      return;
    }

    this.setState({ error: null });
   
    console.log('submit', { email, password });
  };

  render() {
    const { email, password, passwordRepeat, error } = this.state;

    return (
      <div>
        <form onSubmit={this.handleSubmit}>
          <div className="container">
            <h1>Register</h1>
            <p>Please fill in this form to create an account.</p>
            <hr />

            <label htmlFor="email"><b>Email</b></label>
            <input
              id="email"
              name="email"
              type="text"
              placeholder="Enter Email"
              value={email}
              onChange={this.handleChange}
              required
            />

            <label htmlFor="psw"><b>Password</b></label>
            <input
              id="psw"
              name="password"
              type="password"
              placeholder="Enter Password"
              value={password}
              onChange={this.handleChange}
              required
            />

            <label htmlFor="psw-repeat"><b>Repeat Password</b></label>
            <input
              id="psw-repeat"
              name="passwordRepeat"
              type="password"
              placeholder="Repeat Password"
              value={passwordRepeat}
              onChange={this.handleChange}
              required
            />

            <hr />
            <p>By creating an account you agree to our <a href="#">Terms & Privacy</a>.</p>

            {error && <div style={{ color: 'red', marginBottom: 8 }}>{error}</div>}

            <button type="submit" className="registerbtn">Register</button>
          </div>

          <div className="container signin">
            <p>Already have an account? <a href="#">Sign in</a>.</p>
          </div>
        </form>
      </div>
    );
  }
}
