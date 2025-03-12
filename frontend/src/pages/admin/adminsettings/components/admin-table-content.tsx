import { Img, Text, Tr, Td, Flex } from "@chakra-ui/react";
import { useState, useEffect } from "react";
import { getUsers, getRoles, getSkills } from "@/services/API/admin";
import { User, Role, Skill } from "@/types/admin";
import { EditSkillModal } from "./edit-skill-modal";
import { DeleteSkillModal } from "./delete-skill-modal"; 
import DeleteIcon from "../../../../assets/admin-delete-icon.png";
import EditIcon from "../../../../assets/admin-edit-icon.png";

interface Props {
  dataType: string;
}

export const AdminTableContent = ({ dataType }: Props) => {
  const [data, setData] = useState<(User | Role | Skill)[]>([]);
  
  // Edit modal state
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);

  // Delete modal state
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);

  // Selected skill for deletion
  const [selectedSkill, setSelectedSkill] = useState<Skill | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        let result: User[] | Role[] | Skill[] = [];

        if (dataType === "User Management") {
          result = await getUsers();
        } else if (dataType === "Roles") {
          result = await getRoles();
        } else if (dataType === "Skills") {
          result = await getSkills();
        }

        setData(result);
      } catch (error) {
        console.error(`Failed to fetch ${dataType}:`, error);
      }
    };

    fetchData();
  }, [dataType]);

  return (
    <>
      {data.map((item, index) => (
        <Tr key={index}>
          <Td>{index + 1}</Td> {/* Numeric order */}

          {/* Render User Full Name */}
          {"firstName" in item && "lastName" in item ? (
            <Td>{(item as User).firstName} {(item as User).lastName}</Td>
          ) : (
            <Td>{item.name}</Td>
          )}

          {dataType === "User Management" && <Td></Td>}
          {dataType === "Roles" && <Td></Td>}

          {/* Skills only: display type */}
          {dataType === "Skills" && "type" in item ? (
            <Td>{(item as Skill).type}</Td>
          ) : null}

          {/* Action buttons */}
          <Td>
            <Flex gap="10px">
              <Img
                src={EditIcon}
                alt="Edit icon"
                h="20px"
                cursor="pointer"
                // Skills Edit Modal
                onClick={
                  dataType === "Skills"
                    ? () => setIsEditModalOpen(true)
                    : undefined
                }
              />

              {/* Delete icon always visible */}
              <Img
                src={DeleteIcon}
                alt="Delete icon"
                h="20px"
                cursor="pointer"
                // Skills Delete Modal
                onClick={
                  dataType === "Skills"
                    ? () => {
                        setSelectedSkill(item as Skill);
                        setIsDeleteModalOpen(true);
                      }
                    : undefined
                }
              />
            </Flex>
          </Td>
        </Tr>
      ))}

      {/* Edit Skill Modal (only if dataType === "Skills") */}
      {dataType === "Skills" && isEditModalOpen && (
        <EditSkillModal closeModal={setIsEditModalOpen} />
      )}

      {/* Delete Skill Modal (only if dataType === "Skills") */}
      {dataType === "Skills" && isDeleteModalOpen && selectedSkill && (
        <DeleteSkillModal
          isOpen={isDeleteModalOpen}
          onClose={() => {
            setIsDeleteModalOpen(false);
            setSelectedSkill(null);
          }}
          skillId={selectedSkill.id}
          onDeleteSuccess={(deletedId: string) => {
            setData((prevData) =>
              prevData.filter((skill) => (skill as Skill).id !== deletedId)
            );
          }}
        />
      )}
    </>
  );
};

