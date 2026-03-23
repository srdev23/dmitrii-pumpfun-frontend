import { Fragment } from "react";
import { Dialog, Transition } from "@headlessui/react";

export interface ActionModalProps {
  isUpdateModalOpen: boolean;
  setIsUpdateModalOpen: (value: boolean) => void;
  handleCancel: () => void;
  handleUpdate: () => void;
  title: string;
  content: string;
}

export const ActionModal: React.FC<ActionModalProps> = ({
  isUpdateModalOpen,
  setIsUpdateModalOpen,
  handleCancel,
  handleUpdate,
  title,
  content,
}) => {
  return (
    <Transition appear show={isUpdateModalOpen} as={Fragment}>
      <Dialog
        as="div"
        className="relative z-50"
        onClose={() => setIsUpdateModalOpen(false)}
      >
        <Transition.Child
          as={Fragment}
          enter="ease-out duration-300"
          enterFrom="opacity-0"
          enterTo="opacity-100"
          leave="ease-in duration-200"
          leaveFrom="opacity-100"
          leaveTo="opacity-0"
        >
          <div className="fixed inset-0 bg-black bg-opacity-50" />
        </Transition.Child>

        <div className="fixed inset-0 overflow-y-auto">
          <div className="flex min-h-full items-center justify-center p-4">
            <Transition.Child
              as={Fragment}
              enter="ease-out duration-300"
              enterFrom="opacity-0 scale-95"
              enterTo="opacity-100 scale-100"
              leave="ease-in duration-200"
              leaveFrom="opacity-100 scale-100"
              leaveTo="opacity-0 scale-95"
            >
              <Dialog.Panel className="w-full max-w-md transform overflow-hidden rounded-lg bg-secondary_dark_500 p-6 text-left align-middle shadow-xl transition-all">
                <Dialog.Title
                  as="h3"
                  className="text-lg font-medium leading-6 text-white"
                >
                  {title}
                </Dialog.Title>
                <div className="mt-2">
                  <p className="text-sm text-secondary_light_400">
                    {content}
                  </p>
                </div>

                <div className="mt-4 flex justify-end gap-3">
                  <button
                    type="button"
                    className="text-white px-4 py-2 text-sm bg-secondary_dark_600 hover:bg-secondary_dark_700 rounded-md transition-colors"
                    onClick={handleCancel}
                  >
                    No
                  </button>
                  <button
                    type="button"
                    className="text-white px-4 py-2 text-sm bg-primary_dark_700 hover:bg-primary_dark_600 rounded-md transition-colors"
                    onClick={handleUpdate}
                  >
                    Yes
                  </button>
                </div>
              </Dialog.Panel>
            </Transition.Child>
          </div>
        </div>
      </Dialog>
    </Transition>
  );
};
