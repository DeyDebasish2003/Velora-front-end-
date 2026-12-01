import { Dialog, DialogBackdrop, DialogPanel, DialogTitle } from '@headlessui/react';
import { RxCross1 } from 'react-icons/rx';

function Modal({ open, setOpen, children, title = "" }) {
  return (
    <>
      <Dialog open={open} onClose={() => setOpen(false)} className="relative z-[100]">
        <DialogBackdrop className="fixed inset-0 bg-slate-950/75 backdrop-blur-xs transition-opacity duration-500 ease-in-out data-closed:opacity-0" />

        <div className="fixed inset-0 overflow-hidden">
          <div className="absolute inset-0 overflow-hidden">
            <div className="pointer-events-none fixed inset-y-0 right-0 flex max-w-full pl-10">
              <DialogPanel
                transition
                className="pointer-events-auto relative w-screen max-w-[800px] transform transition duration-500 ease-in-out data-closed:translate-x-full sm:duration-700"
              >
                <div className="flex h-full flex-col overflow-y-auto bg-slate-900 text-slate-100 border-l border-slate-800 shadow-2xl">
                  <div className="flex items-center justify-between border-b border-slate-800 px-6 sm:px-8 py-5">
                    <DialogTitle className="font-montserrat font-bold text-white text-2xl">
                      {title}
                    </DialogTitle>
                    <button
                      onClick={() => setOpen(false)}
                      className="text-slate-400 hover:text-white transition-colors p-1 cursor-pointer"
                    >
                      <RxCross1 className="text-2xl" />
                    </button>
                  </div>

                  <div className="relative flex-1 flex flex-col px-6 sm:px-8 py-6">
                    {children}
                  </div>
                </div>
              </DialogPanel>
            </div>
          </div>
        </div>
      </Dialog>
    </>
  );
}

export default Modal;