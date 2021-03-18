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
          Thank you for signing up!
        </AlertTitle>
        <AlertDescription>
          Please check your inbox to confirm your new account in the next 24 hours.
          If you won't receive it or the link expires, open Sign in click  'Resend confimation' and request a new one.
          <br />
          <br />
          <i>I also hope you learned something fun!</i>
        </AlertDescription>
      </Alert>
    </>)
}