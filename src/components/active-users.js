import React, { Fragment } from 'react'

import PropTypes from 'prop-types'

import './active-users.css'

const ActiveUsers = (props) => {
  return (
    <div className="active-users-active-users metrics">
      <span className="active-users-text1">
        {props.statistic1 ?? (
          <Fragment>
            <span className="active-users-text4">
              <span>{/*locale-text_VWtWRX*/}</span>
            </span>
          </Fragment>
        )}
      </span>
      <span className="active-users-text2">
        {props.caption1 ?? (
          <Fragment>
            <span className="active-users-text3">
              <span>{/*locale-text_CCDvbK*/}</span>
            </span>
          </Fragment>
        )}
      </span>
    </div>
  )
}

ActiveUsers.defaultProps = {
  caption1: undefined,
  statistic1: undefined,
}

ActiveUsers.propTypes = {
  caption1: PropTypes.element,
  statistic1: PropTypes.element,
}

export default ActiveUsers
