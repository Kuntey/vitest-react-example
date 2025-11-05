import { useImperativeHandle, useState, type RefObject } from "react";

export function Dialog({ ref }: { ref?: RefObject<{ showDialog: () => void } | null> }) {
    const [open, setOpen] = useState(false)


    useImperativeHandle(ref, () => ({
        showDialog: () => {
            setOpen(true)
        }
    }))

    if (!open) {
        return null
    }
    return (
        <>dialog....</>
    )
}