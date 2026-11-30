import {Link} from "react-router-dom"

export const Logo = ({ size = 'large' }: { size?: 'small' | 'large' }) => {
  return (
    <Link to={'/'}>
      <p
        className={`text-white ${size === 'large' ? 'text-2xl' : 'text-xl'} font-semibold font-lobster leading-[100%]`}>
        <span className={`${size === 'large' ? 'text-4xl' : 'text-[1.625rem]'}`}>F</span>
       or
        <span className="text-emerald">tune</span>
      </p>
    </Link>
  );
};
