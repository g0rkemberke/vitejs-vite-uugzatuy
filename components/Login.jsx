import { useState, useEffect } from 'react';
import { useHistory } from 'react-router-dom';

const initialForm = {
  email: '',
  password: '',
  terms: false,
};

const errorMessages = {
  email: 'Please enter a valid email',
  password: 'Password must be strong',
};

export default function Login() {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [isValid, setIsValid] = useState(false);

  const history = useHistory();

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm({
      ...form,
      [name]: type === 'checkbox' ? checked : value,
    });
  };

  useEffect(() => {
    const newErrors = {};

    if (!/\S+@\S+\.\S+/.test(form.email)) {
      newErrors.email = errorMessages.email;
    }

    // en az 1 büyük, 1 küçük, 1 sayı, min 6
    if (!/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{6,}$/.test(form.password)) {
      newErrors.password = errorMessages.password;
    }

    setErrors(newErrors);

    if (
      Object.keys(newErrors).length === 0 &&
      form.email &&
      form.password &&
      form.terms
    ) {
      setIsValid(true);
    } else {
      setIsValid(false);
    }
  }, [form]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!isValid) return;
    history.push('/success');
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        name="email"
        placeholder="email"
        value={form.email}
        onChange={handleChange}
      />
      {errors.email && <p>{errors.email}</p>}

      <input
        name="password"
        placeholder="password"
        value={form.password}
        onChange={handleChange}
      />
      {errors.password && <p>{errors.password}</p>}

      <input
        type="checkbox"
        name="terms"
        checked={form.terms}
        onChange={handleChange}
      />

      <button disabled={!isValid}>Login</button>
    </form>
  );
}
