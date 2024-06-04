import { Card, CardBody, Text, Flex, Image} from '@chakra-ui/react';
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
        <Flex w = '260px' h='430px' marginLeft='10px' borderRadius={'0px'} direction='column' textAlign='center'>
            <Image src={imageUrl}></Image>
            <Text size='14px'>{staff.name}</Text>
            <Text>{staff.email}</Text>
        </Flex>
    );
};
