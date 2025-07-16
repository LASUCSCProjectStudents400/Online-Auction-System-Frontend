import MiniSpinner from "@/ui/MiniSpinner";
import { Modal, ModalContent, ModalHeader, ModalBody, ModalFooter, Button, useDisclosure } from "@heroui/react";

interface ModalProps {
	modalOpenTitle: string;
	modalTitle: string;
	modalBody: React.ReactNode;
	isLoading?: boolean;
	onSubmit?: () => void;
}

export default function ModalComponent({ modalTitle, modalBody, modalOpenTitle, isLoading, onSubmit }: ModalProps) {
	const { isOpen, onOpen, onOpenChange } = useDisclosure();

	return (
		<>
			<Button
				onPress={onOpen}
				className={`bg-primary text-white w-full p-3 rounded-md ${
					modalOpenTitle === "Ended" ? "bg-gray-400 cursor-not-allowed" : ""
				}`}
				disabled={modalOpenTitle === "Ended"}
			>
				{modalOpenTitle}
			</Button>

			<Modal isOpen={isOpen} onOpenChange={onOpenChange}>
				<ModalContent>
					{(onClose) => (
						<>
							<ModalHeader className="flex flex-col gap-1">{modalTitle}</ModalHeader>
							<ModalBody>{modalBody}</ModalBody>
							<ModalFooter>
								<Button color="danger" variant="light" onPress={onClose}>
									Close
								</Button>
								<Button
									color="primary"
									onPress={onSubmit ? onSubmit : onClose}
									className="flex items-center justify-center space-x-2"
								>
									<span>Action</span>
									{isLoading && <MiniSpinner />}
								</Button>
							</ModalFooter>
						</>
					)}
				</ModalContent>
			</Modal>
		</>
	);
}
