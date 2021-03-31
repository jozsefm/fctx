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
          Team reminder request received!
        </AlertTitle>
        <AlertDescription>
          If an account with this address belongs to any team(s), you will soon receive an email with a list of them.
          <br />
          <br />
          <i>I also hope you learned something fun!</i> 😀
        </AlertDescription>
      </Alert>
    </>)
}