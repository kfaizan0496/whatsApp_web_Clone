import { List, ListItem, Typography,styled } from '@mui/material';
import {Dialog,Box} from '@mui/material';
import { maxHeight, maxWidth, positions } from '@mui/system';
import { qrCodeImage } from '../../constants/data';
import { GoogleLogin } from '@react-oauth/google';
import {jwtDecode} from 'jwt-decode';
import { useContext } from 'react';
import { AccountContext } from '../../context/AccountProvider';


const LoginDialog=()=>{




    const dialogStyle={
        height:"80%",
        width:"60%",
        marginTop:"12%",
        maxWidth:"100%",
        overflow:"none",
        maxHeight:"100%",

    }
    const {setAccount}=useContext(AccountContext)
    const onLoginSuccess=(res)=>{
    console.log("successful Login",res);
    const decode=jwtDecode(res.credential);
    console.log("decode data",decode);
    setAccount(decode)
    }

    

    const onLoginError=(res)=>{
        console.log("Login Failed",res);
        
    }

    
    const Component=styled(Box)`
    display:flex;
    
    `
 const Container=styled(Box)`
  padding:56px 0 56px 56px` 
  
  const QrCode=styled('img')({
    height:264,
    width:264,
    margin:'50px 0 0 50px',
  })

  const Title=styled(Typography)`
  font-size:26px;
  font-weight:300;
  font-family:inherit;
  margin-bottom:25px;
  `

  const StyledList=styled(List)`
  & > li{
   padding:0;
   margin-top:15px;
   font-size:18px;
   line-height:28px
  }`
    return (
        <Dialog 
        open={true}
        PaperProps={{sx:dialogStyle}}
        hideBackdrop={true}
        >
            <Component>
                <Container>
                    <Title >Steps to Log In WhatsApp web</Title>
                    <StyledList>
                        <ListItem>1. Open WhatsApp on your phone</ListItem>
                        <ListItem>2. on Android tap Menu</ListItem>
                        <ListItem>3. Tap Linked device</ListItem>
                        <ListItem>4. Scan the QR code to confirm</ListItem>
                    </StyledList>
                </Container>
                <Box>
                    <QrCode src={qrCodeImage} alt="QR code image" srcset="" />
                </Box>
                <Box style={{position:"relative",top:'50%' ,transform:'translateX(-125%)'}}>
                    <GoogleLogin
                    onSuccess={onLoginSuccess}
                    onError={onLoginError}
                    />
                </Box>
            </Component>
          
        
    
        </Dialog>
    )
}

export default LoginDialog;
