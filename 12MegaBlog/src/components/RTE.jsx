import React from 'react'
import { Editor } from '@tinymce/tinymce-react';
import { Controller } from 'react-hook-form'

export default function RTE({ name, control, label, defaultValue = "" }) {
    return (
        <div className='w-full'>
            {label && <label className='inline-block mb-2 pl-1'>{label}</label>}
            <Controller
                name={name || "content"}
                control={control}
                render={({ field: { onChange } }) => (
                    <Editor
                        apiKey='rdzjnazzjysl0cju8krug5cr7d09j18dcvfbjhuitoe54r1g'
                        initialValue={defaultValue}
                        onEditorChange={onChange}
                        init={{
                            height: 500,
                            menubar: true,
                            plugins: [
                                'anchor', 'autolink', 'charmap', 'codesample', 'emoticons', 'link', 'lists', 'media', 'searchreplace', 'table', 'visualblocks', 'wordcount',
                                'checklist', 'mediaembed', 'casechange', 'formatpainter', 'pageembed', 'a11ychecker', 'tinymcespellchecker', 'permanentpen', 'powerpaste', 'advtable', 'advcode', 'advtemplate', 'tinymceai', 'uploadcare', 'mentions', 'tinycomments', 'tableofcontents', 'footnotes', 'mergetags', 'autocorrect', 'typography', 'inlinecss', 'markdown', 'importword', 'exportword', 'exportpdf'
                            ],
                            toolbar: 'undo redo | tinymceai-chat tinymceai-quickactions tinymceai-review | blocks fontfamily fontsize | bold italic underline strikethrough | link media table mergetags | addcomment showcomments | spellcheckdialog a11ycheck typography uploadcare | align lineheight | checklist numlist bullist indent outdent | emoticons charmap | removeformat',
                            tinycomments_mode: 'embedded',
                            tinycomments_author: 'Author name',
                            mergetags_list: [
                                { value: 'First.Name', title: 'First Name' },
                                { value: 'Email', title: 'Email' },
                            ],
                            // AI Token Provider configuration
                            tinymceai_token_provider: async () => {
                                await fetch(`https://demo.api.tiny.cloud/1/rdzjnazzjysl0cju8krug5cr7d09j18dcvfbjhuitoe54r1g/auth/random`, { method: "POST", credentials: "include" });
                                return { 
                                    token: await fetch(`https://demo.api.tiny.cloud/1/rdzjnazzjysl0cju8krug5cr7d09j18dcvfbjhuitoe54r1g/jwt/tinymceai`, { credentials: "include" }).then(r => r.text()) 
                                };
                            },
                            uploadcare_public_key: 'd7d747d5a1cdc13c1518',
                            content_style: "body { font-family:Helvetica,Arial,sans-serif; font-size:14px }"
                        }}
                    />
                )}
            />
        </div>
    )
}