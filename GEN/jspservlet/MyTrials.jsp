<html>
<!-- for Grid  -->
<link href="../css/dhtmlXGrid.css" rel="stylesheet" type="text/css">
<script src="../../jslib/library.js"></script>
<script src="../../js/dhtmlXCommon.js"></script>
<script src="../../js/dhtmlXGrid.js"></script>
<script src="../../js/dhtmlXGridCell.js"></script>	
	<!-- add below if required -->
	<!--script src="../js/dhtmlXGrid_drag.js"></script-->
	<!--script src="../js/dhtmlXGrid_srnd.js"></script-->
	<!--script src="../js/dhtmlXGrid_start.js"></script-->
<!-- for Grid  -->

<script src="../../js/MyTrials.js"></script>
<head>
<meta http-equiv="Content-Type" content="text/html; charset=iso-8859-1">
<title>Untitled Document</title></head>

<!-- to set grid -->
<!--<body onLoad="doOnLoad()">-->
<body onLoad="toCallExecQury()">

<form name="MyTrials" id="MyTrials"  >
  <div align="center" class="style1">
    <table width="89%" height="278" border="1" align="center" bordercolor="#999999">
      <tr bordercolor="#CCCCCC">
        <td height="25" colspan="6"><input name="sid" type="text" id="sid" value="<%=session.getId()%>" size="25">
        <input name="path" type="text" id="path" value="<%=session.getAttribute("p_path")%>" size="50"></td>

      <tr bordercolor="#CCCCCC">
        <td width="26%" height="29">
			<div align="right">
            	<label id = "deptCd">Department Code</label>
        		&nbsp;
			</div>
		</td>
        <td colspan="4">
			<select name="deptCd" id="deptCd" onBlur="callValidate(this)"> 
				<option value="10">10</option>
				<option value="20">20</option>
				<option value="30">30</option>
			</select>
        	<div align="left"><span class="style1"></span></div>
		</td>
      </tr>
      <tr bordercolor="#CCCCCC">
        <td width="26%" height="29">
			<div align="right">
            	<label id = "Name">Name</label>
        		&nbsp;
			</div>
		</td>
        <td colspan="4"><div align="left" class="style1">
          <input name="Name" type="text" id="Name" size="40" onBlur="callValidate(this)">
        </div>          </td>
      </tr>
      <tr bordercolor="#CCCCCC">
        <td width="26%" height="29">
			<div align="right">
            	<label id = "Prof">Profession</label>
        		&nbsp;
			</div>
		</td>
        <td colspan="4"><div align="left">
          <input name="Prof" type="text" id="Prof" size="40" onBlur="callValidate(this)">          
        <span class="style1">&nbsp;</span></div></td>
      </tr>
      <tr bordercolor="#CCCCCC">
        <td width="26%" height="29">
			<div align="right">
            	<label id = "Sex">Sex</label>
        		&nbsp;
			</div>
		</td>
        <td width="18%"><div align="left" class="style1">
            <input name="Sex" id="Sex" type="radio" value="M" checked> 
        Male</div></td>
        <td width="19%"><div align="left" class="style1">
            <input name="Sex" id="Sex" type="radio" value="F">
        Female</div></td>
        <td colspan="2"><div align="left">&nbsp;<span class="style1">&nbsp;</span></div></td>
      </tr>
	  
      <tr bordercolor="#CCCCCC">
        <td width="26%" height="29">
			<div align="right">
            	<label id = "Permenent">Permenent</label>
        		&nbsp;
			</div>
		</td>
        <td colspan="4"><div align="left" class="style1">
          <input name="Permenent" type="checkbox" id="Permenent" value="Y">
        </div>          </td>
      </tr>

      <!-- grid created -->
	  <tr bordercolor="#CCCCCC" >
			<td height="23" colspan="8">
			<div name ="trial_tlr"  id="trial_tlr" height="150">
			<span class="style1"></span></div>
			</td>
	  </tr>
	  <!-- grid created -->
	  
	  <tr bordercolor="#CCCCCC" >
			<td height="25" colspan="8">
			<div name ="trial_tll"  id="trial_tll" height="150">
			<span class="style1"></span></div>
			</td>
	  </tr>
	  <!-- grid created -->
      <tr bordercolor="#CCCCCC">
        <td height="38"><span class="style1">&nbsp;</span></td>
        <td><input name="Delete" type="button" id="Delete" value="Delete"></td>
        <td><input name="Submit" type="submit" id="Submit" value="Submit"></td>
        <td><input name="Reset" type="reset" id="Reset" value="Reset"></td>
        <td><input name="Return" type="button" id="Return" value="Return"></td>
      </tr>
    </table>
  </div>
</form>
</body>
</html>
