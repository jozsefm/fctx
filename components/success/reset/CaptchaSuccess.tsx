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
          Password reset request received!
        </AlertTitle>
        <AlertDescription>
          If an account is already registered with this address, you will soon receive an email with a single use link to set a new password, it will be valid only in the next 12 hours.
          <br />
          <br />
          <i>I also hope you learned something fun!</i>
        </AlertDescription>
      </Alert>
    </>)
}