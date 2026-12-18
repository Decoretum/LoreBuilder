import { Box, Stack, Typography } from "@mui/joy"

export function HomeNews()
{
    function TitleHeaderBlock()
    {
        return <Typography variant="plain" level="h1" sx={{ fontFamily: 'PixelFont' }}>News & Updates</Typography>
    }
    function BodyBlock()
    {
        return (
            <>
				<Box className='flex text-left'>
					<Typography level="h2" sx={{fontFamily: 'PixelFont'}}>
						Dev 1.0.0 - 12/18/2026
					</Typography>
				</Box>
				<Box className='flex text-left'>
					<Typography level="body-lg" sx={{fontFamily: 'PixelFont'}}>
						Hi everyone! As of writing this, the features for the Home page are currently being developed, including the User Account model and 
                        Security & Verification. Accounts will be stored locally through the Docker container running through the built image with PostgreSQL installed.<br/><br />
                        
                        It's really interesting how so much thought is put into developing the user experience for accessing a simple Home Page coupled with modifying the User's account details.
					</Typography>
				</Box>
            </>
        )
    }
    return (
        <>
			<Stack id="TitleHeader" direction={'column'} className='flex overflow-y-auto border mt-[5%] p-8 bg-[#fae5ac] max-h-80 max-w-[120%] gap-8'>
                <TitleHeaderBlock />
                <BodyBlock />
            </Stack>
        </>
    )
}