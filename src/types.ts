export type LetterStatus = 'published' | 'hidden' | 'removed'

export interface Letter {
    id: string
    title: string
    message: string
    sender_name: string
    needed_count: number
    status: LetterStatus
    created_at: string
}

export type LetterPreview = Pick<Letter, 'id' | 'title'>

export interface NewLetter {
    title: string
    message: string
    sender_name?: string
}

export type ReportReason =
    | 'inappropriate'
    | 'spam'
    | 'self-harm'
    | 'personal-info'
    | 'other'