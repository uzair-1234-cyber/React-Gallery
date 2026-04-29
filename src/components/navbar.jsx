import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import IconButton from '@mui/material/IconButton';
import MenuIcon from '@mui/icons-material/Menu';
import Pagination from '@mui/material/Pagination';
import '../App.css'


export default function DenseAppBar({NextHandler , PreviousHandler, LimitHandler}) {
  return (
    <Box sx={{ flexGrow: 1 }}>
      <AppBar position="static">
        <Toolbar variant="dense">
          <IconButton edge="start" color="inherit" aria-label="menu" sx={{ mr: 2 }}>
            <MenuIcon />
          </IconButton>
          <Typography
            variant="h6"
            component="div"
            sx={{
              color: 'inherit',
            }}

          > 
          
          <div className='limit' style={{display:'flex' , justifyContent:'space-evenly' , gap:'300px' , padding:'10px'}}>
            
            <div style={{display:'flex' , justifyContent:'center' , gap:'20px' , padding:'10px'}}>
               <button  className={"butt"} onClick={PreviousHandler}>Previous</button>
            <button className={"butt"} onClick={NextHandler}>Next</button>
            </div>
            
           

           
             <div style={{display:'flex' , justifyContent:'center' , gap:'20px' , padding:'10px'}}>
               <button className={"butt"} color="primary" onClick={() => LimitHandler(25)}>25</button>
              <button  className={"butt"}  color="primary" onClick={() => LimitHandler(50)}>50</button>
              <button  className={"butt"}  color="primary" onClick={() => LimitHandler(100)}>100</button>
             </div>

               

            </div>
          </Typography>
        </Toolbar>
      </AppBar>
    </Box>
  );
}
