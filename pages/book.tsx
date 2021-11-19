import { useContext, useMemo } from 'react'
import { Flex, Heading, Text, LinkBox, LinkOverlay, Tag, Icon } from '@chakra-ui/react'
import { TimeIcon, ExternalLinkIcon } from '@chakra-ui/icons'
import Head from 'components/Head'
import { MobileContext } from 'contexts/MobileProvider'
import { UserContext } from 'contexts/UserProvider'
import { FlexGrid } from 'components/FlexGrid'
import { VscUnlock } from 'react-icons/vsc'
import { navConfig } from 'constants/pageIds'
import { ChapterStats } from 'components/book/ChapterStats'
import { ChapterSub } from 'components/book/ChapterSub'
import { ChapterOverview } from 'components/book/ChapterOverview'

export default function BookOverview() {
  const { isMobile } = useContext(MobileContext)
  const { user } = useContext(UserContext)
  const restricted = useMemo(() => {
    return !user.loggedIn
  }, [user])

  return <>
    <Head title='Book Overview • Full Context Development'/>
    <Flex
      direction='column'
      justify='flex-start'
      align='center'
      h='100%'
      minH='100vh'
      mt='60px'
      pb='80px'
      bg='#f9f9f9'
    >
      <Heading
        as='h1'
        size={isMobile ? 'xl' : '3xl'}
        color='black'
        textAlign='center'
        p={['10px 20px 10px 20px']}
        mb='15px'
        mt='15px'
      >
        Full Context Sofware Development Book
      </Heading>
      <Text
        textTransform='uppercase'
        fontSize={isMobile ? '1.2rem' : '1.5rem'}
        mb='30px'
        color='#666'
        fontWeight='bold'
        maxW='720px'
        textAlign='start'
      >
        CONTENT OVERVIEW
      </Text>
      <FlexGrid maxW='1400px' margin='0 auto' color='black'>
        <ChapterOverview
          swap
          config={navConfig[1]}
          isFree
          restricted={restricted}
          description={`The introduction explains what are the industy wide problems the book aims to tackle, why are they worth solving
          and how can all this benefit You. Of course there's some personal introduction and you will read about how the author came up with this whole idea.`}
          time='4 min'
          date='Nov. 11, 2021'
          version='1st revision'
          progress='100'
          enjoy='65'
          theop='15'
        />
        <ChapterOverview
          swap
          config={navConfig[2]}
          isFree
          restricted={restricted}
          description={`The book starts off with asking then answering some of the most fundamental questions about our work. Questions we usually don't even think about,
          concerning the very nature of software and development itself. Why? Because the answers will define the core philosophy of Full Context Development.`}
          time='20 min'
          date='Nov. 11, 2021'
          version='1st revision'
          progress='100'
          enjoy='85'
          theop='30'
        />
        <ChapterOverview
          config={navConfig[3]}
          isFree
          restricted={restricted}
          description={`Here we discuss the frequently mentioned but rarely understood term: business value. Examining what it really is,
          formulating our own definition that's actionable by software engineers and identifying all the ways, on a very high level,
          how software can deliver it.`}
          time='17 min'
          date='Nov. 11, 2021'
          version='1st revision'
          progress='100'
          enjoy='70'
          theop='40'
        />
        <ChapterOverview
          config={navConfig[4]}
          description={`We follow up with the other side of our work: technology. This chapter describes all the fundamental areas where
          technology changes can influence the business environment and the core effects it can make. This completes a high level framework
          that helps to see our actions as developers in their full context.`}
          time='14 min'
          date='Nov. 11, 2021'
          version='Initial Draft'
          progress='95'
          enjoy='40'
          theop='50'
        />
        <ChapterOverview
          config={navConfig[5]}
          description={`It's time to get concrete. Here we discuss the exact business mechanics how the User API delivers the 4 business value types.
          This ensures our system is grounded on real facts. Then we summarize the actions developers can take to influence each value category.`}
          time='9 min'
          date='Nov. 11, 2021'
          version='Initial Draft'
          progress='100'
          enjoy='60'
          theop='10'
        />
        <ChapterOverview
          config={navConfig[6]}
          description={`This chapter teaches what's relevant to a software engineer about the fundamentals of user experience 
          so we can later discuss our influence over this area and evaluate our technical decisions with all
          consequences in mind.`}
          time='23 min'
          date='Nov. 11, 2021'
          version='Initial Draft'
          progress='75'
          enjoy='80'
          theop='70'
        />
        <ChapterOverview
          config={navConfig[7]}
          description={`Here you will learn not only about the ways we have to create positive experiences for the users
          but all the nitty-gritty technical details how to actually implement that with the everyday work wo do.
          Rest assured it's relevant even to all engineers regardless of specialization.`}
          time='28 min'
          date='Nov. 11, 2021'
          version='Initial Draft'
          progress='40'
          enjoy='85'
          theop='75'
        />
        <ChapterOverview
          config={navConfig[8]}
          description={`This chapter offers a clean overview of the discussed practical actions we can take
          to improve a software product's appeal.
          It also draws insightful conclusions about the developers' unique role in delivering great UX.`}
          time='5 min'
          date='Nov. 11, 2021'
          version='Initial Draft'
          progress='70'
          enjoy='70'
          theop='80'
        />
        <ChapterOverview
          config={navConfig[9]}
          description={`Here we set the stage for the next couple of chapters about the organizational aspect of our work.
          It explains how much of the full context reaches us in a typical software company
          and how can we uniquely utilize that knowledge. This clarifies the baseline the book teaches you to exceed.`}
          time='11 min'
          date='Nov. 11, 2021'
          version='Initial Draft'
          progress='100'
          enjoy='40'
          theop='10'
        />
        <ChapterOverview
          config={navConfig[10]}
          description={`Our technical choices can deeply affect the efficiency of organizations. Every semi-experienced developer knows this too well.
          This chapter explains the elementary knowledge about organizational structure and performance
          to help you understand all the relevant factors while discussing our influence over this area.`}
          time='31 min'
          date='Nov. 11, 2021'
          version='Initial Draft'
          progress='90'
          enjoy='60'
          theop='75'
        />
        <ChapterOverview
          config={navConfig[11]}
          description={`The main topics discussed here are the 2 major process optimization methodologies,
          specifically adopted by the author to the software development workflow. This is a hands down take
          on the subject that's easily applicable in technical decision making.`}
          time='29 min'
          date='Nov. 11, 2021'
          version='Initial Draft'
          progress='80'
          enjoy='60'
          theop='55'
        />
        <ChapterOverview
          config={navConfig[12]}
          description={`In this chapter we laser-focus on code. The goal is to identify both the general and the
            specific attributes of any codebase that has a relationship with the other elements of the Full Context.
            You will learn the universal optimization targets of code.`}
          time='12 min'
          date='Nov. 11, 2021'
          version='Initial Draft'
          progress='55'
          enjoy='82'
          theop='65'
        />
        <ChapterOverview
          config={navConfig[13]}
          description={`The wider context of our work is finally connected with specific technical attributes in this chapter.
          You will learn to identify the timeless properties of any software technology and to follow their effects along
          the full context of the product.`}
          time='41 min'
          date='Nov. 11, 2021'
          version='Initial Draft'
          progress='75'
          enjoy='95'
          theop='90'
        />
        <ChapterOverview
          config={navConfig[14]}
          description={`In the final chapter we build up a system that helps to identify and track the real values of any software project
            and to constantly align our decisions with them. This calls for collaboration between the different professions and functions
            of a company but there's also advice what to do if there's no central buy-in.`}
          time='15 min'
          date='Nov. 11, 2021'
          version='Initial Draft'
          progress='60'
          enjoy='85'
          theop='90'
        />
        <ChapterOverview
          swap
          noAlt
          config={navConfig[16]}
          description={`These guides offer exact processes to follow when identifying the value-defining elements of the full context.
            Here you will learn how to analyze the purely business related factors that should influence your decision-making process.`}
          time='11 min'
          date='Nov. 11, 2021'
          version='Initial Draft'
          progress='55'
          enjoy='45'
          theop='55'
        />
        <ChapterOverview
          swap
          noAlt
          config={navConfig[17]}
          description={`The user context includes the real problems the application is trying to solve and discusses the ways to find the desired software properties
            that can fulfill them.`}
          time='11 min'
          date='Nov. 11, 2021'
          version='Initial Draft'
          progress='50'
          enjoy='60'
          theop='55'
        />
        <ChapterOverview
          swap
          noAlt
          config={navConfig[18]}
          description={`Here you will learn to identify the strengths and weaknesses of any development process and a way to make
            technology choices that further the strengths and counter the weaknesses.`}
          time='11 min'
          date='Nov. 11, 2021'
          version='Initial Draft'
          progress='20'
          enjoy='45'
          theop='65'
        />
        <ChapterOverview
          swap
          noAlt
          config={navConfig[19]}
          description={`What are the relevant properties of a project that should drive technical decisions? This is another
          timeless topic that will help you to better align your choices with the real goals regardless the technolgies used.`}
          time='15 min'
          date='Nov. 11, 2021'
          version='Initial Draft'
          progress='5'
          enjoy='40'
          theop='65'
        />
      </FlexGrid>
    </Flex>
  </>
}