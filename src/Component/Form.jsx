import React, { useState } from 'react';

function Form() {
    // const [name, setName] = useState('');
    // const [email, setEmail] = useState('');
    // const [password, setPassword] = useState('');
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: ''
    });
 

  return (
    <div>
        <form>
            <div>Name : <input type="text" value={formData.name}/></div>
            <div>Email : <input type="email" value={formData.email}/></div>
            <div>Password : <input type="password" value={formData.password}/></div>
            <button type="submit">Submit</button>
        </form>
    </div>
  );
}
export default Form;