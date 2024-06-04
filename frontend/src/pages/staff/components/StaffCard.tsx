import { Card, CardBody, Text, Flex, Image} from '@chakra-ui/react';
import { StaffProps } from '../../../types/StaffProps';

export const StaffCard = ({ staff }: { staff: StaffProps }) => {
    return (
        /*<Card w = '260px' h='430px' marginLeft='10px' borderRadius={'0px'}>
            <CardBody>
            <CardBody>
                <Image></Image>
                <Text>{staff.name}</Text>
                <Text>{staff.email}</Text>
                <Text>{staff.role}</Text>
            </CardBody>
            </CardBody>
        </Card>*/
        <Flex w = '260px' h='430px' marginLeft='10px' borderRadius={'0px'} direction='column' textAlign='center'>
            <Image src='{staff.img}'></Image>
            <Text>{staff.name}</Text>
            <Text>{staff.email}</Text>
            <Text>{staff.role}</Text>
        </Flex>
    );
};
