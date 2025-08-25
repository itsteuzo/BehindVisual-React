import React, { Fragment } from 'react'

import PropTypes from 'prop-types'

import './testimonal.css'

const Testimonal = (props) => {
  return (
    <div className="testimonal-testimonal testimonal">
      <span className="testimonal-text1">
        {props.quote1 ?? (
          <Fragment>
            <span className="testimonal-text4">
              <span>{/*locale-text_goSeDV*/}</span>
            </span>
          </Fragment>
        )}
      </span>
      <div className="testimonal-author">
        <div className="testimonal-avatar">
          <img
            alt={props.avatarAlt}
            src={props.avatarSrc}
            className="testimonal-image"
          />
        </div>
        <div className="testimonal-user">
          <span className="testimonal-name">
            {props.name1 ?? (
              <Fragment>
                <span className="testimonal-text3">
                  <span>{/*locale-text_OQygwV*/}</span>
                </span>
              </Fragment>
            )}
          </span>
          <span className="testimonal-divider">
            <span>{/*locale-Divider_eR2A3V*/}</span>
          </span>
          <span className="testimonal-from">
            {props.from1 ?? (
              <Fragment>
                <span className="testimonal-text2">
                  <span>{/*locale-text_fnpkgs*/}</span>
                </span>
              </Fragment>
            )}
          </span>
        </div>
      </div>
    </div>
  )
}

Testimonal.defaultProps = {
  avatarAlt: 'image',
  avatarSrc:
    'https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixid=Mnw5MTMyMXwwfDF8c2VhcmNofDV8fGdpcmx8ZW58MHx8fHwxNjY0ODA5MjE1&ixlib=rb-1.2.1&w=200',
  from1: undefined,
  name1: undefined,
  quote1: undefined,
}

Testimonal.propTypes = {
  avatarAlt: PropTypes.string,
  avatarSrc: PropTypes.string,
  from1: PropTypes.element,
  name1: PropTypes.element,
  quote1: PropTypes.element,
}

export default Testimonal
