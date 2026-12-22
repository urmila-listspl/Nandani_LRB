<%@page contentType="text/html"%>
<%@page pageEncoding="UTF-8"%>

<link rel="stylesheet" href="../../csslib/common.css">

<html>
<head><title>Untitled Document</title></head>

<body class="form_bgcolor">
<FORM>
  <TABLE class="form_headerandfooter_bgclr" border="1px" cellpadding="1" cellspacing="0" align="center">
    <tr>
        <td width="10%" class="for_tabledata_center"><img name="companylogo" src="../../images/javalogo.gif" width="35" height="35" alt="Company Logo"></td>
	    <td width="80%" class="form_name"><label><strong>User Group Material Group Link</strong></label>
	    <td width="10%" class="for_tabledata_center"><label>Pritam</label></td>
	</tr>
   </table>
    <br>
	
   <table align=center id="usrgrpmtrlgrp_mst_gen" class="for_tabledata_right">
        <tr>
		<td><label id="ugcode">User Group Code</label> </td>
		<td class="for_tabledata_left"><select name='umg_usergroupcd' id='umg_usergroupcd' class="codenumber_property">
            </select></td>
        <td class="for_tabledata_left"><input type="text" name="ugh_title" id="ugh_title" disabled class="nmordesc_property"></td>
        </tr>
        
		<tr>
		<td></td>
		<td class="for_tabledata_left"><input type="radio" id="umg_orgchartormtrl" name="umg_orgchartormtrl">Organisation Chart</td>
		<td class="for_tabledata_left"><input type="radio" id="umg_orgchartormtrl" name="umg_orgchartormtrl">Material Group</td>
		</tr>
		
        <tr> 
		<td><label id="ocid">Organisation Chart ID</label></td>
        <td class="for_tabledata_left"><select name='umg_orgchrtormtrlgrpcd' id='umg_orgchrtormtrlgrpcd' class="codenumber_property"></select></td>
		<td class="for_tabledata_left"><input type="text" name="ocsm_title" id="ocsm_title" disabled class="nmordesc_property"></td>
        </tr>
		
		<tr> 
		<td><label id="mgcode">Material Group Code</label></td>
        <td class="for_tabledata_left"><select name='umg_orgchrtormtrlgrpcd' id='umg_orgchrtormtrlgrpcd' class="codenumber_property"></select></td>
		<td class="for_tabledata_left"><input type="text" name="mtg_title" id="mtg_title" disabled class="nmordesc_property"></td>
        </tr>
		
		<tr> 
		<td><label id="typeofmg">Type Of Material Group</label></td>
        <td class="for_tabledata_left"><select name='umg_typeofmtrlgrp' id='umg_typeofmtrlgrp' class="nmordesc_property"></select></td>
        </tr>      
	 </TABLE>
	  
	  	<br>
        <div class="form_headerandfooter_bgclr" align="right"> 
      		<input name="Submit" type=button value='Submit' class="for_button" accesskey="S">
     		<input name="Reset" type=button value='Reset' class="for_button" accesskey="R">
      		<input name="Return" type=button value='Return' class="for_button" accesskey="U">
        </div>
	</FORM>
</body>
</html>
