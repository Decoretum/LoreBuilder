import { Alert, Card, IconButton, Typography } from '@mui/joy';
import Input from '@mui/joy/Input';
import Box from '@mui/joy/Box';
import Stack from '@mui/joy/Stack';
import Button from '@mui/joy/Button';
import { JSX, use, useEffect, useState } from 'react';
import { authentication } from '../../Controllers/Authentication';
import { useNavigate } from 'react-router';
import Hint from '../../Components/Hint';
import CloseIcon from '@mui/icons-material/Close';
import WarningIcon from '@mui/icons-material/Warning';
import SuccessIcon from '@mui/icons-material/CheckCircle';
import { AccountHome, AccountHomeStore } from '../../Types/HomeTypes';
import GoBack from '../../Controllers/GoBack';
import StoreCharText from '../../Controllers/StoreCharText';



function LoginBlock ({ username, password, setUsername, setPassword, onSubmit, setIsLogin, handleEnter } 
    : { username: string, password: string, setUsername: (text: string) => void, setPassword: (text: string) => void, onSubmit: () => void, setIsLogin: (b : boolean) => void, handleEnter: () => void }
    ) : JSX.Element
{
    return (
            <Card variant={'soft'} sx={{backgroundColor: '#F3E7D1'}} className="relative flex flex-col justify-center">
                <Typography level='title-lg' sx={{ fontFamily: 'PixelFont'}}> Sign up </Typography> 
                <Stack direction='column' gap={1} className='flex justify-center' spacing={2}>
                    <Typography level='body-md font-[PixelFont]' className='w-20'> Username </Typography> 
                    <Input placeholder='Username' value={username} onChange={(e) => setUsername(e.target.value)} onKeyDown={handleEnter} />

                    <Typography level='body-md font-[PixelFont]' className='w-20'> Password </Typography> 
                    <Input placeholder='Password' type='password' value={password} onChange={(e) => setPassword(e.target.value)} onKeyDown={handleEnter} />

                    <Box className='flex flex-col gap-4 items-center'>
                        <Button sx={{ fontFamily: 'PixelFont', maxWidth: '50%', outline: 'none !important' }} onClick={() => onSubmit()} color='success'> Login </Button>
                        <Box>
                            <Typography level='body-md' sx={{ fontFamily: 'PixelFont'}}> No account? &nbsp;<span className='betterlink' onClick={() => {setIsLogin(false)}}>Create One</span> </Typography>
                        </Box>
                    </Box>
                </Stack>
            </Card>
    )
}

function RegisterBlock({username, password, dateOfBirth, setUsername, setPassword, setDateOfBirth, setIsLogin, onSubmit, handleEnter} 
    : {username: string, password: string, dateOfBirth: string, setUsername: (text: string) => void, setPassword: (text: string) => void, setDateOfBirth: (text: string) => void, setIsLogin: (b: boolean) => void, onSubmit: () => void, handleEnter: () => void}
    )
{
    return (
                <Card variant={'soft'} sx={{backgroundColor: '#F3E7D1'}} className="relative flex flex-col justify-center">
                    <Typography level='title-lg' sx={{ fontFamily: 'PixelFont', marginTop: '4%'}}> Create an Account </Typography> 
                    <Stack direction='column' gap={1} className='flex justify-center mt-[3%] p-[20px]' spacing={4}>
                        <Stack direction='column' spacing={4} className='flex items-center'>
                            <Stack direction='row' className='items-center max-w-[89%]' spacing={2}>
                                <Typography level='body-md font-[PixelFont]' className='w-20'> Username </Typography> 
                                <Input placeholder='Username' value={username} onChange={(e) => setUsername(e.target.value)} onKeyDown={handleEnter} endDecorator={<Hint props='registerUsername'/>} />
                            </Stack>
                            <Stack direction='row' className='items-center max-w-[89%]' spacing={2}>
                                <Typography level='body-md font-[PixelFont]' className='w-20'> Password </Typography> 
                                <Input placeholder='Password' type='password' value={password} onChange={(e) => setPassword(e.target.value)} onKeyDown={handleEnter} endDecorator={<Hint props='registerPassword'/>} />
                            </Stack>
                        </Stack>
                        <Stack direction='column' spacing={6} className=''>
                            <Stack direction='row' className='flex justify-center' spacing={2}>
                                <Typography level='body-md font-[PixelFont]' className='w-20'> Date of Birth </Typography> 
                                <Input 
                                    className='max-w-[60%] max-h-[40%]'
                                    type='date' 
                                    value={dateOfBirth}
                                    onChange={(e) => setDateOfBirth(e.target.value)}
                                />
                            </Stack>
                            <Stack direction='column' className='flex items-center' spacing={2}>
                                <Button sx={{ fontFamily: 'PixelFont', maxWidth: '50%', outline: 'none !important' }} onClick={() => onSubmit()} color='success'> Create Account </Button>
                                <Typography level='body-md' sx={{ fontFamily: 'PixelFont', whiteSpace: 'pre'}}>
                                    Already have an account?&#10;
                                    <span className='betterlink' onClick={() => {setIsLogin(true)}}>  
                                        Login
                                    </span> 
                                </Typography>
                            </Stack>
                        </Stack>
                    </Stack>
                </Card>
    )
}

export function Login () {
    const [ username, setUsername ] = useState('');
    const [ password, setPassword ] = useState('');
    const [ isLogin, setIsLogin ] = useState(true);
    const [ dateOfBirth, setDateOfBirth ] = useState('');
    const { register, login } = authentication(username, password, dateOfBirth);
    const nav = useNavigate();

    // Alert States
    const [alertObject, setAlertObject] = useState({alertText: "", alertIcon: <></>, alertColor: "", alertCss: "hidden flex width-full"});

    async function handleEnter(e : KeyboardEvent)
    {
        if (e.key == "Enter") await onSubmit();
    }
    
    const onSubmit = async () => {
        if (isLogin) {
            const result : object | AccountHome = await login();
            if (!result.hasOwnProperty("Success")) {
                setAlertObject({
                    ...alertObject,
                    alertIcon: <WarningIcon />,
                    alertColor: "danger",
                    alertText: Object.keys(result)[0] as string,
                    alertCss: "flex width-full"
                })
                openAlert();
            } else {
                console.log(result)
                // This raw date must be converted to UTC when converted to string
                const storeDateOfBirth = new Date(result.Success["dateOfBirth"]);
                const storeLastLoggedIn = new Date(result.Success["lastLoggedIn"]);
                const storeDateCreated = new Date(result.Success["dateCreated"]);
                const storeId = result.Success["id"];
                const storeUsername = result.Success["username"];
                const storePassword = result.Success["password"];
                const accountObject : AccountHomeStore = {
                    id: storeId,
                    username: storeUsername,
                    password: storePassword,
                    dateOfBirth: storeDateOfBirth,
                    dateCreated: storeDateCreated,
                    lastLoggedIn: storeLastLoggedIn
                }
                StoreCharText('/login', "", undefined, accountObject);
                GoBack("/HomeLoginSuccess", nav);
            }
        }
        else {
            const result : object = await register();
            console.log(result)
            if (result.hasOwnProperty('Account Successfully Created!'))
            {
                setAlertObject({
                    ...alertObject,
                    alertIcon: <SuccessIcon />,
                    alertColor: "success",
                    alertText: Object.keys(result)[0] as string,
                    alertCss: "flex width-full"
                })
                setIsLogin(true);
                openAlert();
            }
            else
            {
                setAlertObject({
                    ...alertObject,
                    alertIcon: <WarningIcon />,
                    alertColor: "danger",
                    alertText: Object.keys(result)[0] as string,
                    alertCss: "flex width-full"
                })
                openAlert();
            }
        }
    }

    function openAlert() {
        const alert = document.getElementById("alertfade");
        alert!.classList.toggle("fadeOutAlt");
    }

    useEffect(() => {
        setUsername("");
        setPassword("");
    }, [isLogin]);

    return (
        <div className='container-div-background'>
            { isLogin 
                ? <LoginBlock 
                    key="loginblock" 
                    username={username}
                    password={password}
                    setUsername={setUsername} 
                    setPassword={setPassword} 
                    onSubmit={onSubmit}
                    setIsLogin={setIsLogin}
                    handleEnter={handleEnter}
                    /> 
                : <RegisterBlock
                    username={username}
                    password={password}
                    dateOfBirth={dateOfBirth}
                    setUsername={setUsername}
                    setPassword={setPassword}
                    setDateOfBirth={setDateOfBirth}
                    setIsLogin={setIsLogin}
                    onSubmit={onSubmit}
                    handleEnter={handleEnter}
                    />
            }
                <Box className={`absolute bottom-14 ${alertObject.alertCss}`}>
                    <Alert 
                        id="alertfade"
                        startDecorator={alertObject.alertIcon}
                        variant='soft' 
                        color={alertObject.alertColor}
                        className='alert fadeOut'
                        onAnimationEnd={() => setAlertObject({...alertObject, alertCss: "hidden"})}
                        endDecorator={ alertObject.alertColor !== "success" ? 
                            <IconButton onClick={() => setAlertObject({...alertObject, alertCss: "hidden"})}>
                                <CloseIcon />
                            </IconButton>
                            : <></>
                        }
                    >
                        {alertObject.alertText}
                    </Alert>
                </Box> 
        </div>

            
    );
}