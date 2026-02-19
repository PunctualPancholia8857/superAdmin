const Tooltip = ({ text, children }) => {
  return (
    <div className="relative group inline-block cursor-default">
      {children}

      <div
        className="absolute left-1/2 -translate-x-1/2 top-10
        opacity-0 translate-y-1
        group-hover:opacity-100 group-hover:translate-y-0
        transition-all duration-200 ease-out
        pointer-events-none z-20"
      >
        <div className="relative bg-gray-100 text-gray-700 text-xs 
          px-3 py-2 rounded-md shadow-md border border-gray-200 whitespace-nowrap">

          {text}

          <div className="absolute left-1/2 -translate-x-1/2 -top-1 
            w-2.5 h-2.5 bg-gray-100 border-l border-t border-gray-200 rotate-45">
          </div>

        </div>
      </div>
    </div>
  );
};

export default Tooltip;