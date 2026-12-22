


<%@ page contentType="text/html; charset=iso-8859-1" language="java" import="java.sql.*" errorPage="" %>
<!DOCTYPE HTML PUBLIC "-//W3C//DTD HTML 4.01 Transitional//EN" "http://www.w3.org/TR/html4/loose.dtd">
<link rel="stylesheet" href="CSS/heading.css">
<html>
<style type="text/css">
<!--
.style1 {font-size: 18px}
.style5 {font-weight: bold; font-size: 24px;}
-->
</style>
<head>
<meta http-equiv="Content-Type" content="text/html; charset=iso-8859-1">
<title>Untitled Document</title>
</head>

<body class="for_header_background_color">
<form action="" name="Orgchart" id="Orgchart">
       <center>
			<table class="for_table" border="1px" cellpadding="1" cellspacing="0" align="center">
			
				<tr>
					<td width="50" class="for_tabledata_center"><img name="companylogo" src="imgs/javalogo.gif" width="35" height="35" alt="Company Logo"></td>
					<td width="650" class="style1"> 
					  <div align="center"><span class="style5">
				      <label class="style1" > Day Begins </label>
					  </span></div></td>
					<td width="100" class="for_tabledata_center"><label>User Name</label></td>
				</tr>
				
			</table>
</center>
          
		<center> 
          <table  id="tbl_dt" class="for_table" border="1px" cellpadding="1" cellspacing="0" align="center">
	     <tr>
           <td height="510"><table width="430" border="0">
                 <tr>
                    <th width="80" height="34" scope="col"><label id=lab1>Date :</label>&nbsp;</th>
                     <th width="283" scope="col"><input type="text" name="textfield" id="fld_dt"> 
                        (mm/dd/yy)</th>
                </tr>
          </table>
          
            <table width="381" height="231" border="0">
              <tr>
                <th height="225" scope="col"><input type="submit" name="Submit" value="Submit">
                <input name="Reset" type="submit" id="Reset" value="Reset">
                <input type="submit" name="Submit" value="Return"></th>
              </tr>
            </table>
            <div align="right"></div></td>
	     </tr>
	
	
	 
  </table>
</form>

</body>
</html>
