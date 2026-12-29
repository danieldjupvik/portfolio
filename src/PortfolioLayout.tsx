import { Outlet } from 'react-router-dom';
import { Cursor } from '@/components/Cursor';
import { ClickSpark } from '@/components/reactbits';
import './images';
import './scss/style.scss';

export default function PortfolioLayout() {
  return (
    <div className='App'>
      <Cursor />
      <ClickSpark
        sparkColor='#74f7d9'
        sparkSize={12}
        sparkRadius={20}
        sparkCount={8}
        duration={500}
      />
      <Outlet />
    </div>
  );
}
