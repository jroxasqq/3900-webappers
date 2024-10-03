import { Classroom } from '@/types'
import { Box, IconButton, Paper, Typography } from '@mui/material'
import CloseIcon from '@mui/icons-material/Close';

// A tab panel that displays classroom join codes and members
const MembersTabPanel : React.FC<{
    classroom: Classroom
}> = ({ classroom }) => {
  // TODO: replace with api call using classroom.instructors
  const instructors = [
    {
      "user_id": "user_001",
      "name": "John Doe",
      "email": "john@example.com",
      "role": "instructor"
    },
    {
      "user_id": "user_002",
      "name": "Jane Doe",
      "email": "jane@example.com",
      "role": "instructor"
    }
  ]

  // TODO: replace with api call using classroom.students
  const students = [
    {
      "user_id": "user_001",
      "name": "Student1",
      "email": "john@example.com",
      "role": "student",
      "zid": "z1234567"
    },
    {
      "user_id": "user_002",
      "name": "Student1",
      "email": "john@example.com",
      "role": "student",
      "zid": "z1234567"
    },
    {
      "user_id": "user_003",
      "name": "Student1",
      "email": "john@example.com",
      "role": "student",
      "zid": "z1234567"
    },
    {
      "user_id": "user_004",
      "name": "Student1",
      "email": "john@example.com",
      "role": "student",
      "zid": "z1234567"
    },
    {
      "user_id": "user_005",
      "name": "Student1",
      "email": "john@example.com",
      "role": "student",
      "zid": "z1234567"
    },
    {
      "user_id": "user_006",
      "name": "Student1",
      "email": "john@example.com",
      "role": "student",
      "zid": "z1234567"
    },
    {
      "user_id": "user_007",
      "name": "Student1",
      "email": "john@example.com",
      "role": "student",
      "zid": "z1234567"
    },
    {
      "user_id": "user_001",
      "name": "Student1",
      "email": "john@example.com",
      "role": "student",
      "zid": "z1234567"
    },
    {
      "user_id": "user_008",
      "name": "Student1",
      "email": "john@example.com",
      "role": "student",
      "zid": "z1234567"
    },
    {
      "user_id": "user_009",
      "name": "Student1",
      "email": "john@example.com",
      "role": "student",
      "zid": "z1234567"
    },
    {
      "user_id": "user_010",
      "name": "Student1",
      "email": "john@example.com",
      "role": "student",
      "zid": "z1234567"
    },
  ]

  const leaveClassroom = (user_id: string) => {
    // TODO: api call to leave classroom
    // update states of members lists
    console.log(`${user_id} leave ${classroom.name}`);
  }


  return (
    <Box sx={{ display: 'flex', justifyContent: 'center' }}>
      <Paper
        sx={{
          width: '80vw',
          marginTop: 1,
          padding: 4,
          display: 'flex',
          flexDirection: 'column',
          gap: 3
      }}>
        <Box sx={{ display: 'flex', gap: 40}}>
          <Box>
            <Typography variant='h6' >
              Student Join Code
            </Typography>
            <Typography variant='h6' color='#3235FF' fontWeight='bold'>
              {classroom.join_code}
            </Typography>
          </Box>
          <Box>
            <Typography variant='h6'>
              Instructor Join Code
            </Typography>
            <Typography variant='h6' color='#3235FF' fontWeight='bold'>
              {classroom.instructor_code}
            </Typography>
          </Box>
        </Box>
        <Box
          sx={{
            display: 'flex',
            flexDirection: 'column'
          }}
        >
          <Typography variant='h6'>
            Instructors
          </Typography>
          {instructors.map(x => (
            <Box sx={{ display: 'flex', alignItems: 'center'}}>
              <IconButton onClick={() => leaveClassroom(x.user_id)}>
                <CloseIcon fontSize='small'/>
              </IconButton>
              <Typography variant='body1'>
                {x.name}
              </Typography>
            </Box>
          ))}
        </Box>
        <Box
          sx={{
            display: 'flex',
            flexDirection: 'column'
          }}
        >
        <Typography variant='h6'>
          Students
        </Typography>
        {students.map(x => (
          <Box sx={{ display: 'flex', alignItems: 'center'}}>
            <IconButton onClick={() => leaveClassroom(x.user_id)}>
              <CloseIcon fontSize='small'/>
            </IconButton>
            <Typography variant='body1'>
              {x.name} - {x.zid}
            </Typography>
          </Box>
        ))}
        </Box>
      </Paper>
    </Box>
  )
}

export default MembersTabPanel