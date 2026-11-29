interface Props {
    title: string
    message: string
    senderName: string
    createdAt: string
}

export default function LetterContent({ title, message, senderName, createdAt }: Props) {
    const date = new Date(createdAt).toLocaleDateString('en-US', {
        month: '2-digit',
        day: '2-digit',
        year: 'numeric',
    })

    return(
        <article className='text-center'>
            <h1 className='font-heading text-2xl leading-tight sm:text-3xl'>
                Open when...
                <br />
                {title.trim()}
            </h1>
            <p className='font-handwritten mx-auto mt-8 max-w-xl whitespace-pre-wrap wrap-break-word text-xl leading-relaxed sm:text-2xl'>
                {message.trim()}
            </p>
            <p className='font-heading mt-8 text-black/50'>{date}</p>
            <p className='font-heading mt-1 text-lg'>From: {senderName}</p>
        </article>
    )
}