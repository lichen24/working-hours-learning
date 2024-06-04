import { Text, Flex, Image} from '@chakra-ui/react';
import { StaffProps } from '../../../types/StaffProps';
import defaultAvatar from '../../../assets/staffAvatar.png';



export const StaffCard = ({ staff }: { staff: StaffProps }) => {
    const getImageSrc = (img: string) => {
        try {
            return img ? require(`../assets/${img}`) : defaultAvatar;
        } catch (error) {
            return defaultAvatar;
        }
    };

    const imageUrl = getImageSrc(staff.img);
    return (
        <Flex w = '260px' h='430px' marginLeft='15px' borderRadius={'0px'} direction='column' textAlign='center'>
            <Image src={imageUrl} h='260' borderRadius='100%' objectFit='cover' objectPosition='0 0'></Image>
            <Text marginTop='10px'>{staff.lastName} {staff.firstName}</Text>
            <Text fontSize='14px'>{staff.email}</Text>
        </Flex>
    );
};
