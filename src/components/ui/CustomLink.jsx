function CustomLink({ text, loc }) {
  return (
    <li>
      <a
        href={loc}
        className='hover:text-indigo-400 transition-all ease-in-out duration-500'
      >
        {text}
      </a>
    </li>
  );
}

export default CustomLink;
