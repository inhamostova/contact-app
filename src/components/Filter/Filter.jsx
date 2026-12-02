import TextField from '@mui/material/TextField';
import { useDispatch, useSelector } from 'react-redux';
import { changeFilter } from '../../redux/filter/filterSlice';

export const Filter = () => {
  const filter = useSelector(state => state.filter);
  const dispatch = useDispatch();

  const handleChange = evt => {
    dispatch(changeFilter(evt.target.value));
  };

  return (
    <TextField
      sx={{ position: 'absolute', top: '20px', left: '150px' }}
      size="small"
      variant="outlined"
      type="text"
      name="filter"
      value={filter}
      onChange={handleChange}
      placeholder="Find contact..."
    />
  );
};
