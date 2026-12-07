import { Alert, Box, Button, IconButton, Modal, Sheet, Stack, ToggleButtonGroup, Typography } from "@mui/joy";
import { useEffect } from "react";
import { useState } from "react";
import { Link, useLocation } from "react-router";
import { JSX } from "react/jsx-runtime";
import { instance } from "../../Services/AxiosInstance";
import { AccountHome, AccountHomeStore } from "../../Types/HomeTypes";
import { authentication } from "../../Controllers/Authentication";
import store from "../../Redux/store";
import StoreCharText from "../../Controllers/StoreCharText";
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import CancelIcon from '@mui/icons-material/Cancel';

export function Home () {
	const [user, setUser] = useState<AccountHomeStore>();
	const [modalOpen, setModalOpen] = useState(false);
    const [alertText, setAlertText] = useState("");
    const [alert, setAlert] = useState("opacity-0");
	const { logout } = authentication(user?.username, user?.password);
	const location = useLocation();
	
    function openAlert(alertText: string) {
        const alert = document.getElementById("alertfade");
        alert!.classList.toggle("fadeOutAlt");
		setAlert("fadeOut alert flex");
        setAlertText(alertText);
    }

	async function onLogout() : Promise<void>
	{
		const accountObject : AccountHomeStore = {
			id: NaN,
			username: "",
			password: "",
			dateOfBirth: new Date(),
			lastLoggedIn: new Date()
		}

		StoreCharText('/logout', "", undefined, accountObject);

		const request = await logout();
		if (request.hasOwnProperty("Success"))
		{
			openAlert(request['Success']);
			setUser(accountObject);
		} else {
			openAlert(request['Fail']);
		}
			setModalOpen(false);
	}

	useEffect(() => {
		// Obtain logged-in user
		const storeAccount = store.getState().user.account;
		setUser(storeAccount);

		if (storeAccount.id === "" || storeAccount == undefined)
		{
			let acc : AccountHome;
			const request = instance.get(
				"/api/AccountController/RetrieveAccount"
			);
			request.then((data) => {
				acc = data.data;
				setUser(acc);
				console.log(acc)

				// This raw date must be converted to UTC when converted to string
				const storeDateOfBirth = new Date(acc["dateOfBirth"]);
				const storeLastLoggedIn = new Date(acc["lastLoggedIn"]);
				const storeId = acc["id"];
				const storeUsername = acc["username"];
				const storePassword = acc["password"];
				const accountObject : AccountHomeStore = {
					id: storeId,
					username: storeUsername,
					password: storePassword,
					dateOfBirth: storeDateOfBirth,
					lastLoggedIn: storeLastLoggedIn
				}
				StoreCharText('/login', "", undefined, accountObject);
			});
		}
	}, []);

	useEffect(() => {
		// Alert Prompt from Sucessful Login
		const locationState = location.state;
		console.log(locationState)
		if (locationState !== null && locationState.hasOwnProperty("loginSuccess") && locationState["loginSuccess"])
		{
			openAlert("Login Success!");
		}
		else if (locationState !== null && locationState.hasOwnProperty("registerSuccess") && locationState["registerSuccess"])
		{
			openAlert("Account Successfully Created!");
		}

		// Reset Location State
		window.history.replaceState({}, '');

	}, [location])

    // From DB, if user is not "logout", then login this user
    function MenuBlock() : JSX.Element {
		return (
            <>
				<Stack	
					direction={"row"}	
					className='justify-center items-start'
				>
					<ToggleButtonGroup>
						<Stack direction={'row'}>
							<Button
								data-id="home"
								variant="soft"
								sx={{ 
									borderRadius: '1px',
									outline: 'none !important',
									width: 'fit-content',
									borderRight: '1px solid',
									height: '6vh',
									fontFamily: 'PixelFont'
								}}
							>
								Home
								<img 
									onClick={() => {}}
									src='../assets/gaelmade/pixil-house.png'
									className='max-h-[100%] max-w-[100%]'
								/>								
							</Button>
							<Stack className='dropdown'>
								<Button
									aria-controls={'composition-menu'}
									data-id="news"
									variant="soft"
									sx={{ 
										borderRadius: '1px',
										outline: 'none !important',
										width: 'fit-content',
										borderRight: '1px solid',
										height: '6vh',
										fontFamily: 'PixelFont'
									}}
								>
									News
									<img
										src='../assets/gaelmade/pixil-envelope_small.png'
										className='max-h-[60%] max-w-[80%] ml-[12%]'
									/>								
								</Button>	
								<div className='dropdown-content bg-[#FFF6DA]'
									id="composition-menu"
									>
									<Link to={'/'}>New</Link>
									<Link to={'/'}>Account</Link>
									<Link to={'/'}>Logout</Link>
								</div>
							</Stack>
							<Stack className='dropdown'>
								<Button
									aria-controls={'composition-menu'}
									data-id="news"
									variant="soft"
									sx={{ 
										borderRadius: '1px',
										outline: 'none !important',
										width: 'fit-content',
										borderRight: '1px solid',
										height: '6vh',
										fontFamily: 'PixelFont',
									}}
								>
									<Typography sx={{fontFamily: 'PixelFont', marginLeft: '8%'}} level="inherit">Characters</Typography>
									<img 
										src='../assets/gaelmade/pixil-firstman.png'
										className='max-h-[70%] max-w-[90%] ml-[2%]'
									/>								
								</Button>	
								<div className='dropdown-content bg-[#FFF6DA]'
									id="character-menu"
									>
									<Link to={'/characters/creation/origins'}>New</Link>
									<Link to={'/characters'}>Browse</Link>
								</div>
							</Stack>
							<Stack className='dropdown'>
								<Button
									aria-controls={'composition-menu'}
									data-id="news"
									variant="soft"
									sx={{ 
										borderRadius: '1px',
										outline: 'none !important',
										width: 'fit-content',
										height: '6vh',
										fontFamily: 'PixelFont'
									}}
								>
									Account
									<img 
										src='../gear.png'
										className='max-h-[70%] max-w-[90%] ml-[8%]'
									/>								
								</Button>	
								<div className='dropdown-content bg-[#FFF6DA]'
									id="character-menu"
									>
									<Link to={'/login'}>{ user?.username == "" || user?.username == null ? "Register / Login" : "Profile" }</Link>
									<Link to={'/'}>Settings & Information</Link>
									{ (user?.username != "" && user?.username != null) && <Link onClick={() => setModalOpen(true)}>Logout</Link> }
								</div>
							</Stack>
						</Stack>
					</ToggleButtonGroup> 
				</Stack>
            </>
	)
    }

	function BodyBlock() : JSX.Element {
		const [color, setColor] = useState('#C2441C')
		return (
			<Stack direction={'column'} className='flex overflow-y-auto border mt-[5%] p-8 bg-[#fae5ac] max-h-80 gap-8'>
				<Box className='flex justify-start'>
					<Typography level="h2" sx={{fontFamily: 'PixelFont'}}>
						Welcome to Lorebuilder!
					</Typography>
				</Box>
				<Box className='flex justify-start'>
					<Typography level="h3" sx={{fontFamily: 'PixelFont'}}>
						Getting Started
					</Typography>
				</Box>
				<Box className='flex text-left'>
					<Typography level="body-lg" sx={{fontFamily: 'PixelFont'}}>
						Before anything else, please make sure you've read the &nbsp; 
						<a style={{ color: color }} href='https://github.com/Decoretum/Lorebuilder' target='_blank' onMouseLeave={() => setColor('#C2441C')} onMouseOver={() => {setColor('#852E47')}}>
							Github documentation 
						</a> 
						&nbsp; for the technical requirements and starting up of the application. 
					</Typography>
				</Box>
				<Box className='flex text-left'>
					<Typography level="h4" sx={{fontFamily: 'PixelFont'}}>
						Creating an Account
					</Typography>
				</Box>
				<Box className='flex text-left'>
					<Typography level="body-lg" sx={{fontFamily: 'PixelFont'}}>
						Create an account to store your data within the application's local database. Your credentials will remain exclusively <b>yours</b>, so
						it cannot be accessed by other users of this application. 
					</Typography>
				</Box>
				<Box className='flex text-left'>
					<Typography level="body-lg" sx={{fontFamily: 'PixelFont'}}>
						After creating an account, login to that account with the credentials you used. After logging in, the application will maintain your session.
						If you exit the application while logged in, the application will persist the authentication. This means that you will automatically be authenticated the next time you open the application.
					</Typography>
				</Box>
				<Box className='flex text-left'>
					<Typography level="h4" sx={{fontFamily: 'PixelFont'}}>
						Character Creation
					</Typography>
				</Box>
				<Box className='flex text-left'>
					<Typography level="body-lg" sx={{fontFamily: 'PixelFont'}}>
						After logging in, browse to the menu and hover over the <b>Characters</b> button to start creating your character
					</Typography>
				</Box>
			</Stack>
		)	
}

    return (
        <>
            <div className='container-div-background'>
                <Box className='flex flex-col z-2 max-w-[30%] items-center'>
                    <Box className='flex mb-[10vh] w-full items-center justify-center'>
                        <Box>
                            <Typography level='h1' sx = {{ backdropFilter: 'blur(3px)', width: '16vw', fontFamily: 'PixelFont' }}> LoreBuilder </Typography>
                        </Box>
                    </Box>
                    <MenuBlock />
					<BodyBlock />

					{/* Alert */}
					<Alert 
						id="alertfade"
						startDecorator={<CheckCircleIcon />}
						variant='soft' 
						color='success'
						className={`${alert} translate-y-[34%] w-[50%]`}
					>
						{alertText}
					</Alert>

					{/* Modal */}
					<Modal 
						open={modalOpen} 
						onClose={() => setModalOpen(false)}
						className='flex flex-col justify-center items-center'
					>
						<Sheet variant='outlined' className='flex flex-col items-center min-w-[20vw] max-w-[20vw] p-5 rounded-lg outline-none'>
							<Sheet className='m-auto p-3 text-center outline-0'>
								<Typography sx={{ fontFamily: 'PixelFont' }}> Are you sure you want to logout?  </Typography>
							</Sheet>
							<Sheet className='flex flex-row gap-9 justify-center mt-[1vh]'>
								<IconButton variant='soft' onClick={() => onLogout()}>
									<CheckCircleIcon />
								</IconButton>
								<IconButton variant='soft' onClick={() => setModalOpen(false)}>
									<CancelIcon />
								</IconButton>
							</Sheet>
						</Sheet>
					</Modal>
                </Box>
            </div>	
        </>
    )
}