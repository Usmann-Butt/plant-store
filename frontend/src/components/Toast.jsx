import { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { hideToast } from '../store/toastSlice';

export default function Toast() {
  const message = useSelector((state) => state.toast.message);
  const dispatch = useDispatch();

  // hide the toast automatically after 2 seconds
  useEffect(() => {
    if (!message) return;
    const timer = setTimeout(() => dispatch(hideToast()), 2000);
    return () => clearTimeout(timer);
  }, [message, dispatch]);

  if (!message) return null;
  return <div className="toast">🌱 {message}</div>;
}