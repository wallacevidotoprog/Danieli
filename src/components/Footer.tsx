export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-white py-6">
      <div className="container mx-auto px-4">
        <div className="
          flex 
          flex-wrap
          justify-center 
          items-center 
          gap-2
          text-xs
          sm:text-sm
          md:text-base
          text-center
        ">
          <span>
            &copy; {currentYear} Desenvolvido por <strong>Wallace Vidoto</strong>
          </span>

          <span className="hidden sm:inline">|</span>

          <a
            href="https://wa.me/5517991462013"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="WhatsApp"
            className="inline-flex items-center"
          >
           <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="#25D366" viewBox="0 0 24 24">
            <path d="M20.52 3.48A11.81 11.81 0 0 0 12 0C5.37 0 .01 5.36 0 11.98A11.9 11.9 0 0 0 2.39 19.9l-1.55 4.1 4.23-1.54a11.85 11.85 0 0 0 17.85-10.5c0-3.17-1.24-6.15-3.5-8.38zm-8.53 19.1a9.82 9.82 0 0 1-5.03-1.37l-.36-.22-2.51.92.85-2.43-.23-.37A9.78 9.78 0 0 1 2 11.98c0-5.43 4.42-9.85 9.85-9.85A9.83 9.83 0 0 1 22 11.98c0 5.43-4.42 9.85-9.85 9.85zm5.39-7.38c-.3-.15-1.78-.88-2.06-.98-.28-.1-.48-.15-.68.15-.2.3-.78.98-.96 1.18-.17.2-.35.23-.65.08-.3-.15-1.26-.47-2.4-1.5-.89-.79-1.49-1.77-1.67-2.07-.18-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.38-.02-.53-.07-.15-.68-1.63-.93-2.23-.24-.6-.48-.5-.65-.5h-.55c-.2 0-.53.08-.8.38s-1.05 1.02-1.05 2.48c0 1.45 1.06 2.85 1.2 3.05.15.2 2.1 3.2 5.07 4.48.71.31 1.26.5 1.69.63.71.23 1.36.2 1.87.12.57-.08 1.78-.73 2.03-1.43.25-.7.25-1.3.18-1.43-.07-.13-.27-.2-.57-.35z"></path>
          </svg>
          </a>
        </div>
      </div>
    </footer>
  );
}
