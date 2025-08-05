// src/hooks/useScrollTo.js

const useScrollTo = () => {
  const scrollTo = (id) => {
    const element = document.getElementById(id); // <-- PROBLEM AREA
    if (element) {
      element.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });
    }
  };

  return scrollTo;
};

export default useScrollTo;