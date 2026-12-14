import { NavLink } from 'react-router-dom';

export default function NavigationItem({
  to,
  icon: Icon,
  label,
  end = false,
  onClick = null,
  customContent = null
}) {
  return (
    <NavLink
      to={to}
      end={end}
      onClick={onClick}
      className={({ isActive }) =>
        `relative flex items-center px-3 py-2 text-white
         after:absolute after:bottom-0 after:left-3 after:right-3 after:h-0.5 after:bg-white after:content-['']
         after:origin-center after:transition-transform after:duration-[800ms] after:ease-out
         hover:after:scale-x-100 focus-visible:after:scale-x-100 ${
           isActive ? 'font-bold after:scale-x-100' : 'after:scale-x-0'
         }`
      }
    >
      {({ isActive }) =>
        customContent ? (
          customContent(isActive)
        ) : (
          <>
            <Icon className="mr-2 h-4 w-4" />
            <span>{label}</span>
          </>
        )
      }
    </NavLink>
  );
}