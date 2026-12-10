function Button({ variant = 'primary', text, className = '', onClick }) {
  const buttonStyles = {
    primary: 'bg-blue-500 focus-within:ring-blue-500',

    secondary: 'bg-indigo-400 focus-within:ring-indigo-400',

    danger: 'bg-red-500 focus-within:ring-red-500',

    success: 'bg-green-500 focus-within:ring-green-500',
  };

  return (
    <button
      className={`py-2 px-3 text-white rounded-md cursor-pointer  hover:-translate-y-1 transition-all duration-1000 focus:translate-y-0 ${buttonStyles[variant]} focus-within:ring-2 focus-within:ring-offset-2 ${className}`}
      onClick={onClick}
    >
      {text}
    </button>
  );
}

export default Button;
