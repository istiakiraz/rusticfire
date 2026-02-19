import { Link, useLocation } from 'react-router';
import { MdArrowForwardIos } from 'react-icons/md';

const capitalize = (str) => {
  return str
    .split('-')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
};

export default function Breadcrumb() {
  const location = useLocation();
  const pathnames = location.pathname.split('/').filter(x => x);

  return (
    <div className='flex gap-2 items-center'>
      <Link className='text-sm md:text-base' to='/'>Home</Link>
      {pathnames.map((name, index) => {
        const routeTo = `/${pathnames.slice(0, index + 1).join('/')}`;
        const isLast = index === pathnames.length - 1;

        return (
          <span key={routeTo} className='flex text-sm md:text-base items-center gap-2'>
            <MdArrowForwardIos size={12} />
            {isLast ? (
              <span className='font-bold '>{capitalize(name)}</span>
            ) : (
              <Link to={routeTo}>{capitalize(name)}</Link>
            )}
          </span>
        );
      })}
    </div>
  );
}
