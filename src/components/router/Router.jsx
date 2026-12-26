import React from 'react'
const ROUTES = {}

function Router(props) {

    let [path, setPath] = React.useState("")

    function init(){
        window.onhashchange = (hash) => {
            setPath(hash.newURL.split("#").pop())
        }
    }

    React.useEffect(() => {
        init()
        props.children.forEach((child) => ROUTES[child.props.path] = child)
        if (!window.location.hash) {
            window.location.hash = Object.keys(ROUTES)[0]
        } else {
            let url = window.location.hash.split("#").pop();
            setPath(url)
        }
    })

    return (
      <div>
        { path ? ROUTES[path] : undefined }
      </div>
    )
   
}

export default Router