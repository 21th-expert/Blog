export default function Write() {
return (
<div className="container">
<h1>Write New Post</h1>
<input type="text" placeholder="Title" />
<textarea rows={8} placeholder="Write your content here..." />
<button>Publish</button>
</div>
);
}