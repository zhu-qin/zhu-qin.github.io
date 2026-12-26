import React from 'react'

function Route(props) { 

    let [view, setView] = React.useState(<div></div>)
 
    React.useEffect(() => {
        let newView = React.createElement(props.component)
            setView(newView)
        return () => {
            setView(undefined)
        }
    },[])

    return (
        <div>
            {view ? view : undefined}
        </div>     
    )
}

export default Route