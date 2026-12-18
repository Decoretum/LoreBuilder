import { Box, Typography, Stack } from "@mui/joy";
import { JSX } from "react/jsx-runtime";
import { AccountHomeStore } from "../../../Types/HomeTypes";

export function HomeAccountInfo({ user } : { user: AccountHomeStore | undefined }) : JSX.Element
{
	// Contains Information for:
	// 1. Logged-in User
	// 2. Privacy and Statement
	// Carriage Return for HTML newline: &#10;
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