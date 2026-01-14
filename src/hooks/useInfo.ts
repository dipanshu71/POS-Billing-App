import { useSelector } from 'react-redux';
import { RootState } from '../redux/store';

export default function useInfo() {
  return useSelector((state: RootState) => state.auth);
}
