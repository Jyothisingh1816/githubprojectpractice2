import React from 'react'

export default function Register() {
  return (
    <React.Fragment>
      <div className="container">
        <div className="row d-flex justify-content-center">
            <div className="col-md-6">
                <div className="card">
                    <div className="card-header bg-primary">
                        <p className="h1 text-center text-white">Register Page</p>
                    </div>
                    <div className="card-body">
                        <div className="form-group">
                            <input type="number" className="form-control" placeholder="EmployeeID"/>
                        </div>
                        <div className="form-group">
                            <input type="text" className="form-control" placeholder="Employee Name"/>
                        </div>
                        <div className="form-group">
                            <input type="number" className="form-control" placeholder="Employee Salary"/>
                        </div>
                        <button className="btn btn-primary btn-sm">Register</button>
                    </div>
                </div>
            </div>
        </div>
      </div>
    </React.Fragment>
  )
}
