import { checkUniqueTeam } from "lib/checkUniqueService"
import { renameTeam } from "lib/manageClientService"
import { normalize } from "lib/normalizeString"
import { Ref, useCallback, useEffect, useRef, useState } from "react"
import {
  Heading,
  Spinner,
  Button,
  Text,
  Flex,
  Icon,
  VStack,
  FormControl,
  InputGroup,
  Input,
  FormErrorMessage,
  InputRightElement,
  FormHelperText,
} from '@chakra-ui/react'
import { IoSettingsOutline } from "react-icons/io5"
import { FaRegEdit, FaSyncAlt } from "react-icons/fa"
import { CheckIcon } from "@chakra-ui/icons"
import { BsX } from "react-icons/bs"
import { FiCheckCircle } from "react-icons/fi"
import { ImCancelCircle } from "react-icons/im"

export const TeamEditState = ({ team, closeSettings, toast, storeContext }) => {
  const [teamName, setTeamName] = useState('')
  const [filledName, setFilledName] = useState(false)
  const [isNameUnique, setIsNameUnique] = useState(false)
  const [checkState, setCheckState] = useState('initial')
  const [saveState, setSaveState] = useState('initial')
  const teamNameRef: Ref<HTMLInputElement> = useRef()
  
  useEffect(() => {
    if (teamNameRef.current) {
      teamNameRef.current.value = team.teamDisplayName
      setTeamName(team.teamDisplayName)
    } 
  }, [teamNameRef.current])

  const onTeamNameChange = useCallback((event) => {
    if (event.target?.value?.length > 0) {
      if (!filledName) {
        setFilledName(true)
      }
    } else {
      setFilledName(false)
    }
    setTeamName(event.target?.value)
  }, [filledName])

  const onTeamNameFocus = useCallback(() => {
    setCheckState('initial')
    setSaveState('initial')
  }, [])

  const onTeamNameCheck = useCallback(async () => {
    setCheckState('inprogress')
    const { status, message, unique } = await checkUniqueTeam(team.teamId, normalize(teamName))
    if (status) {
      setCheckState('initial')
      toast({
        title: "Failed to check if the handler is unique",
        description: message,
        status: "error",
        duration: 9000,
        isClosable: true,
      })
    } else {
      setIsNameUnique(unique)
      setCheckState('checked')
    }
  }, [team, teamName])

  const onSave = useCallback(async () => {
    setSaveState('inprogress')
    const { message } = await renameTeam(team.teamId, teamName)
    if (message === 'OK') {
      storeContext({ reload: true })
    } else {
      toast({
        title: "Failed to update the name",
        description: message,
        status: "error",
        duration: 9000,
        isClosable: true,
      })    
    }
    setSaveState('saved')
    setFilledName(false)
    setIsNameUnique(false)
    setCheckState('initial')
  }, [team, teamName])
  
  return (
    <Flex flexDir='column' alignItems='center'>
      <Flex flexDir='row' alignItems='center' justifyContent='center' h='50px' m='30px 0'>
        <Icon as={IoSettingsOutline} w='1.9rem' h='1.9rem' display='inline-block' mr='15px'/>
        <Heading as="h1" size="lg" color='black' textAlign='center'>
          <Text>{ team.teamDisplayName } - Settings</Text>
        </Heading>
      </Flex>
      <Text textAlign='center' color='gray'>This is under active development, so for now the only action possible here is:</Text>
      <Flex backgroundColor='#F0F0F0' border='1px solid #c1c1c1' borderRadius='8px' boxShadow='0px 0px 30px #d7d7d7' mt='50px' maxW='800px' p='25px 25px 20px 25px'>
        <VStack spacing='30px'>
          <Flex flexDir='row' mb='-10px'>
            <Flex mr='15px' pos='relative' top='4px'>
              <Icon as={FaRegEdit} h='1.75rem' w='1.75rem' display='inline-block' mr='5px' />
              <Text pos='relative' top='2px'>Rename:</Text>
            </Flex>
            <FormControl id="name" isInvalid={false} w='unset'>
              <InputGroup>
                <Input
                  maxW='400px'
                  pr="4.5rem"
                  type='text'
                  placeholder="Enter the new name"
                  color='black'
                  background='white'
                  borderColor='#a2a2a2'
                  required
                  ref={teamNameRef}
                  onChange={onTeamNameChange}
                  onFocus={onTeamNameFocus}
                />
                {checkState === 'inprogress'
                  ? <InputRightElement children={<Spinner color="blue.600" size='sm' />} />
                  : checkState === 'checked'
                    ? isNameUnique
                      ? <InputRightElement children={<CheckIcon color="#31FF91" />} />
                      : <InputRightElement children={<BsX color="red" />} />
                    : null
                }
              </InputGroup>
              <FormErrorMessage>The name is missing or invalid</FormErrorMessage>
              <FormHelperText color='black'>
                {teamName
                  ? <Text maxW='290px' pl='3px'>Handler: @{normalize(teamName)}{checkState === 'checked' ? isNameUnique ? ' is unique' : ' is not unique' : null}</Text>
                  : null
                }
              </FormHelperText>
            </FormControl>
          </Flex>
          <Text textAlign='center' color='#444' maxW='400px' fontSize='0.9rem'>
            <sup>*</sup>The generated handler has to be: unique in the organization, 1 to 100 characters long.
            <Text textAlign='center' color='#444' maxW='400px' fontSize='0.9rem'>
              <sup>*</sup>Let the members know about the change because they won't be able to log in with the old name/handler.
            </Text>
          </Text>
        </VStack>
      </Flex>
      <Flex w='60%' mt='50px'>
        <Flex w='33.333%' justifyContent='flex-start'>
          <Button leftIcon={<FiCheckCircle />} variant="outline" size='sm' onClick={onSave} disabled={!filledName || !isNameUnique || checkState !== 'checked' || saveState === 'saved'}
            {...(isNameUnique && checkState === 'checked' && saveState !== 'saved' ? { colorScheme: 'blue' } : null)}
            isLoading={saveState === 'inprogress'}
            loadingText="Saving..."
          >
            Save
          </Button>
        </Flex>
        <Flex w='33.333%' justifyContent='flex-start'>
          <Button leftIcon={<FaSyncAlt />} variant="outline" size='sm' onClick={onTeamNameCheck} disabled={!filledName || checkState === 'checked'}
            {...(filledName && checkState !== 'checked' ? { colorScheme: 'blue' } : null)}
          >
            Check handler
          </Button>
        </Flex>
        <Flex w='33.333%' justifyContent='flex-end'>
          <Button leftIcon={<ImCancelCircle />} variant="outline" size='sm' onClick={closeSettings}
            {...(saveState === 'saved' ? { colorScheme: 'blue' } : null)}
          >
            Close
          </Button>
        </Flex>
      </Flex>
    </Flex>
  )
}