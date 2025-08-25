import React, { Fragment } from 'react'

import PropTypes from 'prop-types'

import './card.css'

const Card = (props) => {
  return (
    <div className={`card-card ${props.rootClassName} `}>
      <span className="card-text10">
        {props.text1 ?? (
          <Fragment>
            <span className="card-text21">
              <span>{/*locale-text_ltuc51*/}</span>
            </span>
          </Fragment>
        )}
      </span>
      <span className="card-text11">
        <span>{/*locale-text_BTqMlX*/}</span>
      </span>
      <div className="card-get-started">
        <span className="card-text12">
          {props.text21 ?? (
            <Fragment>
              <span className="card-text23">
                <span>{/*locale-text_9BmljM*/}</span>
              </span>
            </Fragment>
          )}
        </span>
      </div>
      <span className="card-text13">
        {props.text11 ?? (
          <Fragment>
            <span className="card-text18">
              <span>{/*locale-text_51xH7T*/}</span>
            </span>
          </Fragment>
        )}
      </span>
      <div className="card-bullet-points">
        <div className="card-point1">
          <svg viewBox="0 0 877.7142857142857 1024" className="card-icon1">
            <path d="M877.714 512c0 242.286-196.571 438.857-438.857 438.857s-438.857-196.571-438.857-438.857 196.571-438.857 438.857-438.857 438.857 196.571 438.857 438.857z"></path>
          </svg>
          <span className="card-text14">
            {props.text31 ?? (
              <Fragment>
                <span className="card-text19">
                  <span>{/*locale-text_UQYh59*/}</span>
                </span>
              </Fragment>
            )}
          </span>
        </div>
        <div className="card-point2">
          <svg viewBox="0 0 877.7142857142857 1024" className="card-icon3">
            <path d="M877.714 512c0 242.286-196.571 438.857-438.857 438.857s-438.857-196.571-438.857-438.857 196.571-438.857 438.857-438.857 438.857 196.571 438.857 438.857z"></path>
          </svg>
          <span className="card-text15">
            {props.text41 ?? (
              <Fragment>
                <span className="card-text24">
                  <span>{/*locale-text_jgoPt-*/}</span>
                </span>
              </Fragment>
            )}
          </span>
        </div>
        <div className="card-point3">
          <svg viewBox="0 0 877.7142857142857 1024" className="card-icon5">
            <path d="M877.714 512c0 242.286-196.571 438.857-438.857 438.857s-438.857-196.571-438.857-438.857 196.571-438.857 438.857-438.857 438.857 196.571 438.857 438.857z"></path>
          </svg>
          <span className="card-text16">
            {props.text51 ?? (
              <Fragment>
                <span className="card-text20">
                  <span>{/*locale-text_AsJnEO*/}</span>
                </span>
              </Fragment>
            )}
          </span>
        </div>
        <div className="card-point4">
          <svg viewBox="0 0 877.7142857142857 1024" className="card-icon7">
            <path d="M877.714 512c0 242.286-196.571 438.857-438.857 438.857s-438.857-196.571-438.857-438.857 196.571-438.857 438.857-438.857 438.857 196.571 438.857 438.857z"></path>
          </svg>
          <span className="card-text17">
            {props.text61 ?? (
              <Fragment>
                <span className="card-text22">
                  <span>{/*locale-text_NqG13-*/}</span>
                </span>
              </Fragment>
            )}
          </span>
        </div>
      </div>
    </div>
  )
}

Card.defaultProps = {
  rootClassName: '',
  text11: undefined,
  text31: undefined,
  text51: undefined,
  text1: undefined,
  text61: undefined,
  text21: undefined,
  text41: undefined,
}

Card.propTypes = {
  rootClassName: PropTypes.string,
  text11: PropTypes.element,
  text31: PropTypes.element,
  text51: PropTypes.element,
  text1: PropTypes.element,
  text61: PropTypes.element,
  text21: PropTypes.element,
  text41: PropTypes.element,
}

export default Card
