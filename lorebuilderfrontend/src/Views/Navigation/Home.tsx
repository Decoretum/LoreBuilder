import { Alert, Box, Button, IconButton, Modal, Sheet, Stack, ToggleButtonGroup, Typography } from "@mui/joy";
import { forwardRef, useEffect, useImperativeHandle, useRef } from "react";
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
import AssignmentIndOutlinedIcon from '@mui/icons-material/AssignmentIndOutlined';


interface AlertHandle {
    openAlert: (alertText: string, isInformational?: boolean) => void;
}

function CharacterMenuLinks({loggedIn, fallbackFunction}:{loggedIn: boolean, fallbackFunction : () => void}) : JSX.Element
{
	if (loggedIn)
	{
		return (
			<>
				<Link 
					to={'/characters/creation/origins'}
				>
					New
				</Link>
				<Link 
					to={'/characters'}
				>
					Browse
				</Link>
			</>
		)
	}
	else
	{
		return (
			<>
				<Link 
					onClick={fallbackFunction}
				>
					New
				</Link>
				<Link 
					onClick={fallbackFunction}
				>
					Browse
				</Link>
			</>
		)
	}
}

function AccountMenuLinks({ user, setAccountInfo, setModalOpen } : { user: AccountHomeStore | undefined, setAccountInfo: (arg: boolean) => void, setModalOpen: (arg: boolean) => void }) : JSX.Element
{
	return (
		<>
			{ (user?.username != "" && user?.username != null) 
				? (<Link> Profile </Link>)  
				: <Link to={'/login'}> Register / Login </Link> 
			}

			<Link onClick={() => setAccountInfo(true)}>Settings & Information</Link>

			{ (user?.username != "" && user?.username != null) 
				&& <Link onClick={() => setModalOpen(true)}>Logout</Link> 
			}
		</>
	)
}

const HomeAlert = forwardRef<AlertHandle>(( props, ref ) => {
	const [alertEl, setAlertEl] = useState({alertCss: "opacity-0", alertText: "", alertIcon: <CheckCircleIcon />, alertColor: ""});
		
	function openAlert(alertText: string, isInformational?: boolean) {
		const alertCss = "fadeOut alert";
		let alertIcon = <CheckCircleIcon />;
		let alertColor = "success";
		if (isInformational != undefined)
		{
			alertIcon = <AssignmentIndOutlinedIcon />;
			alertColor = "warning";
		}
		const alert = document.getElementById("alertfade");
		alert!.classList.toggle("fadeOutAlt");
		setAlertEl({
			alertCss: alertCss,
			alertColor: alertColor,
			alertIcon: alertIcon,
			alertText: alertText
		});
	}

	useImperativeHandle(ref, () => {
		return {
			openAlert,
		}
	});

	return (
		<Alert 
			id="alertfade"
			startDecorator={alertEl.alertIcon}
			variant='soft' 
			color={alertEl.alertColor}
			className={`${alertEl.alertCss} flex translate-y-[34%] w-[90%]`}
		>
			{alertEl.alertText}
		</Alert>
	)
});

export function Home () {
	const [user, setUser] = useState<AccountHomeStore>();
	const [modalOpen, setModalOpen] = useState(false);
	const [accountInfo, setAccountInfo] = useState(false);
	const [profileInfo, setProfileInfo] = useState(false);
	const alertRef = useRef<AlertHandle>(null);
	const { logout } = authentication(user?.username, user?.password);
	const location = useLocation();
	
	function promptCharacterLink() : void
	{
		if (Number.isNaN(user?.id) && (user?.username == null || user?.username == ""))
		{
			alertRef.current?.openAlert("Login to Create and View Characters", true);
		}
	}

	async function onLogout() : Promise<void>
	{
		const accountObject : AccountHomeStore = {
			id: NaN,
			username: "",
			password: "",
			dateOfBirth: new Date(),
			dateCreated: new Date(),
			lastLoggedIn: new Date(),
		}

		StoreCharText('/logout', "", undefined, accountObject);

		const request = await logout();
		if (request.hasOwnProperty("Success"))
		{
			alertRef.current?.openAlert(request['Success']);
			setUser(accountObject);
		} else {
			alertRef.current?.openAlert(request['Fail']);
		}
			setModalOpen(false);
	}

	useEffect(() => {
		// Obtain logged-in user
		const storeAccount = store.getState().user.account;
		setUser(storeAccount);
		console.log(storeAccount)

		if (storeAccount.id === "" || storeAccount == undefined)
		{
			let acc : AccountHome;
			const request = instance.get(
				"/api/AccountController/RetrieveAccount"
			);
			request.then((data) => {
				acc = data.data;
				const noAccountLoggedIn = acc.id == 0 && acc.username == null && acc.password == null;
				if (noAccountLoggedIn)
				{
					acc.id = NaN;
				}
				console.log(acc)

				// This raw date must be converted to UTC when converted to string
				const storeDateOfBirth = new Date(acc["dateOfBirth"]);
				const storeLastLoggedIn = new Date(acc["lastLoggedIn"]);
				const storeDateCreated = new Date(acc["dateCreated"]);
				const storeId = acc["id"];
				const storeUsername = acc["username"];
				const storePassword = acc["password"];
				const accountObject : AccountHomeStore = {
					id: storeId,
					username: storeUsername,
					password: storePassword,
					dateOfBirth: storeDateOfBirth,
					dateCreated: storeDateCreated,
					lastLoggedIn: storeLastLoggedIn
				}
				setUser(accountObject);
				console.log(accountObject)
				StoreCharText('/login', "", undefined, accountObject);
			});
		}
	}, []);

	useEffect(() => {
		// Alert Prompt from Sucessful Login
		const locationState = location.state;
		console.log(locationState)
		if (locationState !== null && locationState.hasOwnProperty("loginSuccess"))
		{
			alertRef.current?.openAlert("Login Success!");
		}
		else if (locationState !== null && locationState.hasOwnProperty("registerSuccess"))
		{
			alertRef.current?.openAlert("Account Successfully Created!");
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
								onClick={() => setAccountInfo(false)}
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
										<CharacterMenuLinks 
											loggedIn={!Number.isNaN(user?.id) && (user?.username != null && user?.username != "")} 
											fallbackFunction={promptCharacterLink}
										/>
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
									id="account-menu"
									>
									<AccountMenuLinks user={user} setAccountInfo={setAccountInfo} setModalOpen={setModalOpen} />
								</div>
							</Stack>
						</Stack>
					</ToggleButtonGroup> 
				</Stack>
            </>
	)
    }

	function MainBlock() : JSX.Element {
		if(accountInfo)
		{
			return <AccountInfoBlock user={user} />
		}

		// Make this the Last Case
		else
		{
			return <BodyBlock />
		}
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

	function ProfileBlock() : JSX.Element {

	}

	// Contains Information for:
	// 1. Logged-in User
	// 2. Privacy and Statement
	// Carriage Return for HTML newline: &#10;
	function AccountInfoBlock({ user } : { user: AccountHomeStore | undefined }) : JSX.Element {
		function UserAccountInfo () : JSX.Element | undefined {
			console.log(user)
			if (!Number.isNaN(user?.id))
			{
				const month = new Intl.DateTimeFormat("en-US", { month: "numeric" }).format(user?.dateOfBirth)
				const date = user?.dateOfBirth.getDate().toLocaleString();
				const year = new Intl.DateTimeFormat("en-US", { year: "numeric" }).format(user?.dateOfBirth)
				const getAge = (userDate: Date | undefined, isAccountAge?: boolean) => {
					const userMonthNum = userDate?.getMonth();
					const userDayNum = userDate?.getDate();
					const userYearNum = userDate?.getFullYear();
					const currentMonthNum = new Date().getMonth();
					const currentDayNum = new Date().getDate();
					const currentDayYear = new Date().getFullYear();
					if (!isAccountAge)
					{
						const init = currentDayYear - userDate!.getFullYear();
						if (currentMonthNum > userMonthNum) return init;
						else if (currentMonthNum == userMonthNum)
						{
							if (currentDayNum >= userDayNum) return init;
							else return init - 1;
						}
						else return init - 1;
					}

					else
					{
						console.log(user)
						let monthAccountAge = ((currentDayYear - userYearNum) * 12);
						if (currentMonthNum < userMonthNum) monthAccountAge += currentMonthNum;
						else if (currentMonthNum == userMonthNum)
						{
							if (currentDayNum < userDayNum) monthAccountAge += (currentMonthNum -1);
							else monthAccountAge += (currentMonthNum - userMonthNum);
						}	
						else monthAccountAge += (currentMonthNum - userMonthNum)				
						return monthAccountAge;	
					} 
 				} 

				return (
					<>
						<Box className='flex text-left'>
							<Typography level="h3" sx={{fontFamily: 'PixelFont'}}>
								Account Information
							</Typography>
						</Box>
						<Box className='flex text-left whitespace-pre wrap-anywhere'>
							<Typography level="body-lg" sx={{fontFamily: 'PixelFont'}}>
								User: { user?.username }&#10;&#10;
								Date of Birth: &nbsp;{ month }/{ date }/{ year } ({ getAge(user?.dateOfBirth) } y.o.)&#10;&#10;
								Last Date & Time of Login:&#10; { user?.lastLoggedIn.toDateString() }, &nbsp;{ user?.lastLoggedIn.toLocaleTimeString() }&#10;&#10;
								Account Age: { getAge(user?.dateCreated, true) }&nbsp; months
							</Typography>
						</Box>
					</>
				)
			}
		}
		return (
			<Stack direction={'column'} className='flex overflow-y-auto border mt-[5%] p-8 bg-[#fae5ac] max-h-80 max-w-[120%] gap-8'>
				<UserAccountInfo />
				<Box className='flex justify-start'>
					<Typography level="h2" sx={{fontFamily: 'PixelFont'}}>
						Account Privacy & Security
					</Typography>
				</Box>
				<Box className='flex text-left'>
					<Typography level="h3" sx={{fontFamily: 'PixelFont'}}>
						Compartmentalized User Information
					</Typography>
				</Box>
				<Box className='flex text-left'>
					<Typography level="body-lg" sx={{fontFamily: 'PixelFont'}}>
						This application enables multiple users to create and login to their accounts separately. The data that is created and persisted during a session with a logged-in user <b>remain</b> exclusively to
						that user, <b>unless</b> the user permits the visibility of certain data to be public. Data persistence is due to the usage of React's State management and Redux. 
					</Typography>
				</Box>
				<Box className='flex text-left'>
					<Typography level="h4" sx={{fontFamily: 'PixelFont'}}>
						Data State
					</Typography>
				</Box>
				<Box className='flex text-left'>
					<Typography level="body-lg" sx={{fontFamily: 'PixelFont', whiteSpace: 'pre-line'}}>
						Every user interaction is paired with intentional data persistence. If User A is logged in to the application, then the client application will be programmed to retrieve certain data that point to User A. This data will persist throughout the session as long as needed for User A
						to accomplish his/her's operations. &#10;
						
						Not all pages in the client application will utilize the entirety of the user's data. Most pages require accessing at least half or less than half of the user's information. There
						are also no background processes being executed from the server-side that intend to scrape or store your data and other users' data without consent. &#10;
					</Typography> 
				</Box>
				<Box className='flex text-left'>
					<Typography level="h4" sx={{fontFamily: 'PixelFont'}}>
						Data Publishing
					</Typography>
				</Box>
				<Box className='flex text-left'>
					<Typography level="body-lg" sx={{fontFamily: 'PixelFont', whiteSpace: 'pre-line'}}>
						Data of the user's content (ex., Characters, World-building, Narratives) can be published for other users' indulgence. Here is an example: &#10;&#10; 
						<b>User A</b> creates <b>Artifact A</b>, and information regarding <b>Artifact A</b> is exclusive to User A &nbsp;<b>by default</b>. Let's say that User A is feeling confident and optimistic,
						so he/she wants to make <b>Artifact A</b> public to other users of this application. &#10;&#10;

						Within the same page of creating or modifying <b>Artifact A</b>, there will be a widget which allows the user to publicize <b>Artifact A</b>. User A clicks the button,
						then User A will be prompted for a password to authorize the publicizing of <b>Artifact A</b>'s information.
					</Typography>
				</Box>
				<Box className='flex text-left'>
					<Typography level="h3" sx={{fontFamily: 'PixelFont'}}>
						No SQL Injections
					</Typography>
				</Box>
				<Box className='flex text-left'>
					<Typography level="body-lg" sx={{fontFamily: 'PixelFont', whiteSpace: 'pre-line'}}>
						This application utilizes <b>EF Core</b>, an Object-Relational Mapper for C# which enables developers to use C# semantics such as LINQ queries and C# objects
						to interact with the Database. EF Core utilizes prepared statements for SQL querying, which disables the SQL input from affecting the raw SQL program by separating &nbsp;
						<b>SQL User Data</b> and <b>SQL Query</b>. Because of this separation, the SQL queries to be executed from the prepared statements cannot access unauthorized data.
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
					<MainBlock />

					{/* Alert */}
					<HomeAlert ref={alertRef} />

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