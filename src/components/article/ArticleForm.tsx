import { useId, useState, type FormEvent, type ReactNode } from 'react'
import { ApiError } from '../../api/http'
import awaitToError from '../../lib/await-to-error'
import { useArticleStore } from '../../stores/useArticleStore'
import type { ArticleFieldErrors, ArticleInput, ArticleStatus } from '../../types/article'
import { Alert } from '../ui/Alert'
import { Button } from '../ui/Button'

type ArticleValues = Pick<ArticleInput, 'title' | 'content' | 'category'>

interface ArticleFormProps {
  initialValues?: ArticleValues
  onSubmit: (input: ArticleInput) => Promise<void>
  onSaved: (input: ArticleInput) => void
}

const EMPTY: ArticleValues = { title: '', content: '', category: '' }

const controlClass =
  'w-full border bg-surface px-3.5 py-2.5 text-[15px] leading-6 text-ink placeholder:text-ink-muted'

export function ArticleForm({ initialValues = EMPTY, onSubmit, onSaved }: ArticleFormProps) {
  const [values, setValues] = useState<ArticleValues>(initialValues)
  const [errors, setErrors] = useState<ArticleFieldErrors>({})
  const [formError, setFormError] = useState<string | null>(null)
  const [pending, setPending] = useState<ArticleStatus | null>(null)
  const categories = useArticleStore((state) => state.articles)
  const categoryOptions = [...new Set(categories.map((article) => article.category))].sort()
  const categoryListId = useId()

  const setField = (field: keyof ArticleValues, value: string) => {
    setValues((current) => ({ ...current, [field]: value }))
    setErrors((current) => ({ ...current, [field]: undefined }))
  }

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    // Enter in a text field submits with the first button, Draft, which is the safe choice.
    const submitter = (event.nativeEvent as SubmitEvent).submitter as HTMLButtonElement | null
    const status: ArticleStatus = submitter?.value === 'publish' ? 'publish' : 'draft'

    setPending(status)
    setFormError(null)
    const input: ArticleInput = { ...values, status }
    const [error] = await awaitToError(onSubmit(input))
    setPending(null)

    if (!error) {
      onSaved(input)
    } else if (error instanceof ApiError && Object.keys(error.fields).length > 0) {
      setErrors(error.fields)
      if (error.fields.status) setFormError(error.fields.status)
    } else {
      setFormError(error.message)
    }
  }

  return (
    <form
      noValidate
      onSubmit={handleSubmit}
      className="flex flex-col gap-5 border border-rule bg-surface p-5 sm:p-8"
    >
      {formError && <Alert>{formError}</Alert>}

      <Field label="Title" error={errors.title}>
        {(props) => (
          <input
            {...props}
            type="text"
            value={values.title}
            onChange={(event) => setField('title', event.target.value)}
            className={`${controlClass} ${errors.title ? 'border-danger' : 'border-rule'}`}
          />
        )}
      </Field>

      <Field label="Category" error={errors.category}>
        {(props) => (
          <>
            <input
              {...props}
              type="text"
              list={categoryListId}
              value={values.category}
              onChange={(event) => setField('category', event.target.value)}
              className={`${controlClass} ${errors.category ? 'border-danger' : 'border-rule'}`}
            />
            <datalist id={categoryListId}>
              {categoryOptions.map((category) => (
                <option key={category} value={category} />
              ))}
            </datalist>
          </>
        )}
      </Field>

      <Field label="Content" error={errors.content}>
        {(props) => (
          <textarea
            {...props}
            rows={12}
            value={values.content}
            onChange={(event) => setField('content', event.target.value)}
            className={`${controlClass} min-h-48 resize-y ${errors.content ? 'border-danger' : 'border-rule'}`}
          />
        )}
      </Field>

      <div className="flex flex-wrap justify-end gap-3">
        <Button type="submit" name="status" value="draft" disabled={pending !== null}>
          {pending === 'draft' ? 'Saving…' : 'Draft'}
        </Button>
        <Button type="submit" name="status" value="publish" variant="primary" disabled={pending !== null}>
          {pending === 'publish' ? 'Publishing…' : 'Publish'}
        </Button>
      </div>
    </form>
  )
}

interface FieldControlProps {
  id: string
  'aria-invalid': boolean
  'aria-describedby': string | undefined
}

interface FieldProps {
  label: string
  error?: string
  children: (props: FieldControlProps) => ReactNode
}

function Field({ label, error, children }: FieldProps) {
  const id = useId()
  const errorId = `${id}-error`

  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="text-sm font-semibold">
        {label}
      </label>
      {children({ id, 'aria-invalid': Boolean(error), 'aria-describedby': error ? errorId : undefined })}
      {error && (
        <p id={errorId} className="text-[13px] leading-[18px] text-danger">
          {error}
        </p>
      )}
    </div>
  )
}
