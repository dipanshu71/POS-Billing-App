import { jwtDecode } from 'jwt-decode';
import { useSelector } from 'react-redux';
import { RootState } from '../redux/store';

export default function useDecodedData(): any | null {
  const token = useSelector((state: RootState) => state.auth.token);

  if (!token) return null;

  try {
    return jwtDecode<any>(token);
  } catch {
    return null;
  }
}
