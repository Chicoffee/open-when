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
            <h1 className='font-heading text-3xl leading-tight sm:text-4xl'>
                Open when...
                <br />
                {title.trim()}
            </h1>
            <p className='font-handwritten mx-auto mt-10 max-w-xl whitespace-pre-wrap wrap-break-word text-2xl leading-relaxed sm:text-3xl'>
                {message.trim()}
            </p>
            <p className='font-heading mt-10 text-black/50'>{date}</p>
            <p className='font-heading mt-1 text-xl'>From: {senderName}</p>
        </article>
    )
}