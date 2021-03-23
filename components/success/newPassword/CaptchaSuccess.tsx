import {
  Alert,
  AlertTitle,
  AlertDescription,
  AlertIcon,
} from '@chakra-ui/react'

export const CaptchaSuccess = () => {
  return (
    <>
      <Alert
        status="success"
        variant="subtle"
        flexDirection="column"
        alignItems="center"
        justifyContent="center"
        textAlign="center"
        height="auto"
        mt='20px'
      >
        <AlertIcon boxSize="40px" mr={0} />
        <AlertTitle mt={4} mb={1} fontSize="lg">
          The new password is sucessfully set!
        </AlertTitle>
        <AlertDescription>
          Please log in using the new password.
          <br />
          <br />
          <i>I also hope you learned something fun!</i> 😀
        </AlertDescription>
      </Alert>
    </>)
}