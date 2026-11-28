import { Button, Tooltip } from "@mui/joy";
type propType = {
    props: string
}

export default function Hint (props : propType) {
    let val = '';
    switch (props.props)
    {
        case 'present':
            val = 'Whether you\'re ashamed or proud of yourself, write what you do now';
            break;
        case 'physical':
            val = 'Describe yourself physically. What do you actually look like?'
            break;
        case 'past':
            val = 'Narrate the events and phenomena which\n made the current you, You';
            break;
        case 'personality':
            val = 'Describe your restrained and unhinged self, unbeknownst to the concept of akwardness';
            break;
        case 'skills':
            val = 'What can you do?';
            break;
        case 'strength':
            val = 'What sets you apart from the others? What empowers you and drives you forward?';
            break;
        case 'magic':
            val = 'Are you capable of otherworldly feats?';
            break;
        case 'gear':
            val = 'Describe your gear'
            break;
        case 'registerUsername':
            { 
                const start = 'The username must:\n\n -not end with a space\n';
                const str1 = '- not have 2 consecutive space literals\n';
                const str2 = '- not have 2 consecutive underscore literals\n';
                const str3 = '- have at least 3 consecutive letter characters\n';
                const str4 = '- not have a total of 4 spaces\n'
                val = start + str1 + str2 + str4 + str3;
                break;
            }
        case 'registerPassword':
            {
                const start = 'The password must:\n\n';
                const str1 = '- have at least 4 consecutive letter characters\n';
                const str2 = '- have at least 5 numeric characters\n';
                const str3 = '- have at 4 special characters\n';
                val = start + str1 + str2 + str3;
                break;
            }
    }

    return (
        <Tooltip title = {val} variant='soft' sx = {{ fontFamily: 'PixelFont', whiteSpace: 'pre', fontSize: 14 }}>
            <Button variant="soft" color="neutral" sx={{ ml: 'auto' }}>
            ?
            </Button>
        </Tooltip>
    )
}